// Fonction serveur Vercel : se connecte à Tableau Cloud via PAT et agrège les 4 vues du classeur KPI Partners
export default async function handler(req, res) {
  const TABLEAU_SERVER = process.env.TABLEAU_SERVER || 'https://dub01.online.tableau.com';
  const TABLEAU_SITE = process.env.TABLEAU_SITE || 'tiime';
  const PAT_NAME = process.env.TABLEAU_PAT_NAME;
  const PAT_SECRET = process.env.TABLEAU_PAT_SECRET;
  const API_VERSION = '3.23';

  if (!PAT_NAME || !PAT_SECRET) {
    return res.status(200).json({
      source: 'demo',
      message: 'Variables TABLEAU_PAT_NAME et TABLEAU_PAT_SECRET non configurées. Mode démonstration actif.'
    });
  }

  try {
    // 1. Authentification auprès de Tableau Cloud
    const authRes = await fetch(`${TABLEAU_SERVER}/api/${API_VERSION}/auth/signin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        credentials: {
          personalAccessTokenName: PAT_NAME,
          personalAccessTokenSecret: PAT_SECRET,
          site: { contentUrl: TABLEAU_SITE }
        }
      })
    });

    if (!authRes.ok) {
      const errText = await authRes.text();
      return res.status(401).json({ error: 'Échec authentification Tableau Cloud', details: errText });
    }

    const authData = await authRes.json();
    const token = authData.credentials.token;
    const siteId = authData.credentials.site.id;

    // 2. Récupération des vues du classeur "KPI Partners"
    const viewsRes = await fetch(
      `${TABLEAU_SERVER}/api/${API_VERSION}/sites/${siteId}/views?filter=workbookName:eq:KPI%20Partners`,
      {
        headers: {
          'X-Tableau-Auth': token,
          'Accept': 'application/json'
        }
      }
    );
    const viewsData = await viewsRes.json();
    const views = viewsData.views?.view || [];

    const targetViews = {
      newCustomers: views.find(v => v.name === 'Nouveaux Customers payants'),
      deployed: views.find(v => v.name === 'Dossiers déployés | Conquête'),
      mrrTotal: views.find(v => v.name === 'MRR | Total'),
      mrrVar: views.find(v => v.name === 'MRR | Variations')
    };

    // Fonction utilitaire pour télécharger les données CSV d'une vue avec filtres Tableau
    async function fetchViewCsv(viewObj, filters = {}) {
      if (!viewObj) return '';
      const params = new URLSearchParams();
      for (const [k, v] of Object.entries(filters)) {
        params.append(`vf_${k}`, v);
      }
      const query = params.toString() ? `?${params.toString()}` : '';
      const csvRes = await fetch(
        `${TABLEAU_SERVER}/api/${API_VERSION}/sites/${siteId}/views/${viewObj.id}/data${query}`,
        { headers: { 'X-Tableau-Auth': token } }
      );
      return await csvRes.text();
    }

    // 3. Extraction parallèle avec les filtres métier validés
    const [csvNewCustomers, csvDeployed, csvMrrTotal, csvMrrVar] = await Promise.all([
      fetchViewCsv(targetViews.newCustomers, {
        'Prise en charge': 'Customer',
        'Affichage': 'Mensuel'
      }),
      fetchViewCsv(targetViews.deployed, { 'Affichage': 'Mensuel' }),
      fetchViewCsv(targetViews.mrrTotal, { 'Affichage': 'Mensuel' }),
      fetchViewCsv(targetViews.mrrVar, { 'Affichage': 'Mensuel' })
    ]);

    // 4. Déconnexion propre du jeton de session
    await fetch(`${TABLEAU_SERVER}/api/${API_VERSION}/auth/signout`, {
      method: 'POST',
      headers: { 'X-Tableau-Auth': token }
    });

    return res.status(200).json({
      source: 'tableau',
      syncedAt: new Date().toISOString(),
      rawCsv: {
        newCustomers: csvNewCustomers,
        deployed: csvDeployed,
        mrrTotal: csvMrrTotal,
        mrrVar: csvMrrVar
      }
    });
  } catch (error) {
    return res.status(500).json({ error: 'Erreur lors de la synchronisation Tableau', details: error.message });
  }
}
