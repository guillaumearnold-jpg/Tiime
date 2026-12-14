# Tiime Partners Dashboard — Guide de mise en ligne (sans code)

Ce dossier contient ton site complet prêt à être mis en ligne gratuitement sur **Vercel** avec :
- Ton interface complète (filtres par Mois, Référent, Partenaire, Cabinet, objectifs modifiables et détail par cabinet).
- Le connecteur automatique vers Tableau Cloud (`dub01.online.tableau.com` • site `tiime` • classeur `KPI Partners`).
- Le bouton **« Rafraîchir »** et la synchronisation automatique tous les matins à 06h00.

## Étapes pour le mettre en ligne en 10 minutes :

1. **Décompresse** ce fichier ZIP sur ton ordinateur (clic droit -> *Extraire tout*).
2. Crée un compte gratuit sur **github.com**, clique sur **New repository** (nomme-le `tiime-partners`), puis clique sur **uploading an existing file** et glisse tous les fichiers du dossier extrait. Clique sur **Commit changes**.
3. Crée un compte gratuit sur **vercel.com** (en cliquant sur *Continue with GitHub*).
4. Sur Vercel, clique sur **Add New... -> Project**, sélectionne `tiime-partners`, puis ouvre la section **Environment Variables** avant de cliquer sur Deploy :
   - Ajoute `TABLEAU_PAT_NAME` = *le nom de ton PAT Tableau*
   - Ajoute `TABLEAU_PAT_SECRET` = *le code secret de ton PAT Tableau*
5. Clique sur **Deploy** : au bout de 1 minute, Vercel te donne ton adresse web privée en ligne !
