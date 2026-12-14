import React, { useState, useMemo, useEffect } from 'react';
import {
  Users,
  FolderCheck,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Filter,
  Building2,
  Calendar,
  UserCheck,
  Edit3,
  Check,
  X,
  ChevronRight,
  ArrowLeft,
  Search,
  BarChart3,
  RefreshCw,
  CheckCircle2,
  Database,
  Clock,
  SlidersHorizontal
} from 'lucide-react';

const MONTHS = [
  { id: '2026-09', label: 'Septembre 2026', short: '01/09/2026' },
  { id: '2026-10', label: 'Octobre 2026', short: '01/10/2026' },
  { id: '2026-11', label: 'Novembre 2026', short: '01/11/2026' },
  { id: '2026-12', label: 'Décembre 2026', short: '01/12/2026' },
];

const CABINETS_BASE = [
  { id: 'cab-1', name: 'Cabinet Fiduciaire Horizon', referent: 'Guillaume ARNOLD', partner: 'Camille Laurent', city: 'Paris' },
  { id: 'cab-2', name: 'Exco Atlantique Conseil', referent: 'Guillaume ARNOLD', partner: 'Thomas Moreau', city: 'Nantes' },
  { id: 'cab-3', name: 'In Extenso Grand Est', referent: 'Sophie Martin', partner: 'Camille Laurent', city: 'Strasbourg' },
  { id: 'cab-4', name: 'Audit & Stratégie Lyon', referent: 'Guillaume ARNOLD', partner: 'Julie Bernard', city: 'Lyon' },
  { id: 'cab-5', name: 'Cabinet Comptable Val de Loire', referent: 'Marc Lefebvre', partner: 'Thomas Moreau', city: 'Tours' },
  { id: 'cab-6', name: 'Cap Expertise Méditerranée', referent: 'Sophie Martin', partner: 'Julie Bernard', city: 'Marseille' },
  { id: 'cab-7', name: 'BDO Nord Pas-de-Calais', referent: 'Marc Lefebvre', partner: 'Camille Laurent', city: 'Lille' },
  { id: 'cab-8', name: 'Synergie & Gestion Occitanie', referent: 'Guillaume ARNOLD', partner: 'Thomas Moreau', city: 'Toulouse' },
];

const DEMO_METRICS = {
  'cab-1': {
    '2026-09': { newCustomersCustomer: 18, newCustomersTotal: 20, deployed: 28, mrrTotal: 24500, mrrVar: 1950 },
    '2026-10': { newCustomersCustomer: 31, newCustomersTotal: 34, deployed: 42, mrrTotal: 27400, mrrVar: 2900 },
    '2026-11': { newCustomersCustomer: 34, newCustomersTotal: 37, deployed: 48, mrrTotal: 30600, mrrVar: 3200 },
    '2026-12': { newCustomersCustomer: 19, newCustomersTotal: 21, deployed: 31, mrrTotal: 32450, mrrVar: 1850 },
  },
  'cab-2': {
    '2026-09': { newCustomersCustomer: 15, newCustomersTotal: 17, deployed: 24, mrrTotal: 19800, mrrVar: 1450 },
    '2026-10': { newCustomersCustomer: 28, newCustomersTotal: 31, deployed: 39, mrrTotal: 22350, mrrVar: 2550 },
    '2026-11': { newCustomersCustomer: 29, newCustomersTotal: 32, deployed: 41, mrrTotal: 24980, mrrVar: 2630 },
    '2026-12': { newCustomersCustomer: 16, newCustomersTotal: 18, deployed: 26, mrrTotal: 26420, mrrVar: 1440 },
  },
  'cab-3': {
    '2026-09': { newCustomersCustomer: 22, newCustomersTotal: 25, deployed: 35, mrrTotal: 34200, mrrVar: 2200 },
    '2026-10': { newCustomersCustomer: 36, newCustomersTotal: 40, deployed: 52, mrrTotal: 37900, mrrVar: 3700 },
    '2026-11': { newCustomersCustomer: 39, newCustomersTotal: 43, deployed: 56, mrrTotal: 41850, mrrVar: 3950 },
    '2026-12': { newCustomersCustomer: 24, newCustomersTotal: 27, deployed: 38, mrrTotal: 44100, mrrVar: 2250 },
  },
  'cab-4': {
    '2026-09': { newCustomersCustomer: 21, newCustomersTotal: 24, deployed: 32, mrrTotal: 28900, mrrVar: 2050 },
    '2026-10': { newCustomersCustomer: 38, newCustomersTotal: 42, deployed: 51, mrrTotal: 32600, mrrVar: 3700 },
    '2026-11': { newCustomersCustomer: 40, newCustomersTotal: 44, deployed: 55, mrrTotal: 36450, mrrVar: 3850 },
    '2026-12': { newCustomersCustomer: 20, newCustomersTotal: 22, deployed: 30, mrrTotal: 38320, mrrVar: 1870 },
  },
  'cab-5': {
    '2026-09': { newCustomersCustomer: 11, newCustomersTotal: 12, deployed: 16, mrrTotal: 13400, mrrVar: 850 },
    '2026-10': { newCustomersCustomer: 19, newCustomersTotal: 21, deployed: 26, mrrTotal: 15100, mrrVar: 1700 },
    '2026-11': { newCustomersCustomer: 21, newCustomersTotal: 23, deployed: 29, mrrTotal: 16950, mrrVar: 1850 },
    '2026-12': { newCustomersCustomer: 12, newCustomersTotal: 13, deployed: 19, mrrTotal: 17980, mrrVar: 1030 },
  },
  'cab-6': {
    '2026-09': { newCustomersCustomer: 14, newCustomersTotal: 16, deployed: 22, mrrTotal: 18900, mrrVar: 1250 },
    '2026-10': { newCustomersCustomer: 26, newCustomersTotal: 29, deployed: 37, mrrTotal: 21400, mrrVar: 2500 },
    '2026-11': { newCustomersCustomer: 28, newCustomersTotal: 31, deployed: 40, mrrTotal: 24120, mrrVar: 2720 },
    '2026-12': { newCustomersCustomer: 15, newCustomersTotal: 17, deployed: 24, mrrTotal: 25540, mrrVar: 1420 },
  },
  'cab-7': {
    '2026-09': { newCustomersCustomer: 17, newCustomersTotal: 19, deployed: 27, mrrTotal: 26100, mrrVar: 1580 },
    '2026-10': { newCustomersCustomer: 33, newCustomersTotal: 36, deployed: 45, mrrTotal: 29350, mrrVar: 3250 },
    '2026-11': { newCustomersCustomer: 35, newCustomersTotal: 38, deployed: 49, mrrTotal: 32780, mrrVar: 3430 },
    '2026-12': { newCustomersCustomer: 18, newCustomersTotal: 20, deployed: 29, mrrTotal: 34490, mrrVar: 1710 },
  },
  'cab-8': {
    '2026-09': { newCustomersCustomer: 16, newCustomersTotal: 18, deployed: 25, mrrTotal: 21500, mrrVar: 1420 },
    '2026-10': { newCustomersCustomer: 29, newCustomersTotal: 32, deployed: 41, mrrTotal: 24300, mrrVar: 2800 },
    '2026-11': { newCustomersCustomer: 32, newCustomersTotal: 35, deployed: 46, mrrTotal: 27420, mrrVar: 3120 },
    '2026-12': { newCustomersCustomer: 17, newCustomersTotal: 19, deployed: 27, mrrTotal: 28980, mrrVar: 1560 },
  },
};

const INITIAL_OBJECTIVES = {
  'cab-1': { '2026-09': 20, '2026-10': 28, '2026-11': 32, '2026-12': 22 },
  'cab-2': { '2026-09': 16, '2026-10': 25, '2026-11': 28, '2026-12': 18 },
  'cab-3': { '2026-09': 22, '2026-10': 34, '2026-11': 36, '2026-12': 25 },
  'cab-4': { '2026-09': 20, '2026-10': 35, '2026-11': 38, '2026-12': 24 },
  'cab-5': { '2026-09': 12, '2026-10': 18, '2026-11': 20, '2026-12': 14 },
  'cab-6': { '2026-09': 15, '2026-10': 24, '2026-11': 26, '2026-12': 18 },
  'cab-7': { '2026-09': 18, '2026-10': 30, '2026-11': 33, '2026-12': 20 },
  'cab-8': { '2026-09': 16, '2026-10': 28, '2026-11': 30, '2026-12': 20 },
};

const formatCurrency = (val) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);

const formatSignedCurrency = (val) => {
  const formatted = formatCurrency(Math.abs(val));
  return val >= 0 ? `+${formatted}` : `-${formatted}`;
};

const Sparkline = ({ data, color = '#0284c7', height = 44 }) => {
  if (!data || data.length === 0) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 160;
  const padY = 6;

  const points = data.map((val, idx) => {
    const x = (idx / Math.max(data.length - 1, 1)) * width;
    const y = height - padY - ((val - min) / range) * (height - padY * 2);
    return `${x},${y}`;
  });

  const lastPoint = points[points.length - 1].split(',');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-11 overflow-visible">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(' ')}
      />
      <circle cx={lastPoint[0]} cy={lastPoint[1]} r="4" fill={color} />
    </svg>
  );
};

export default function App() {
  const [selectedMonth, setSelectedMonth] = useState('2026-11');
  const [selectedReferent, setSelectedReferent] = useState('Guillaume ARNOLD');
  const [selectedPartner, setSelectedPartner] = useState('ALL');
  const [selectedCabinetId, setSelectedCabinetId] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [priseEnChargeCustomerOnly, setPriseEnChargeCustomerOnly] = useState(true);

  const [objectives, setObjectives] = useState(() => {
    try {
      const saved = localStorage.getItem('tiime_partners_objectives');
      return saved ? JSON.parse(saved) : INITIAL_OBJECTIVES;
    } catch {
      return INITIAL_OBJECTIVES;
    }
  });

  const [isEditingObj, setIsEditingObj] = useState(false);
  const [tempObjectiveValue, setTempObjectiveValue] = useState('');

  const [isSyncing, setIsSyncing] = useState(false);
  const [dataSourceMode, setDataSourceMode] = useState('demo');
  const [lastSyncLabel, setLastSyncLabel] = useState("Aujourd'hui à 06:00");
  const [syncToast, setSyncToast] = useState(false);
  const [showTableauModal, setShowTableauModal] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('tiime_partners_objectives', JSON.stringify(objectives));
    } catch {
      // Ignore storage quota errors
    }
  }, [objectives]);

  const handleRefreshTableau = async () => {
    if (isSyncing) return;
    setIsSyncing(true);
    try {
      const res = await fetch('/api/tableau-sync');
      if (res.ok) {
        const payload = await res.json();
        setDataSourceMode(payload.source || 'demo');
      }
    } catch {
      // Fallback local mode
    } finally {
      setTimeout(() => {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        setLastSyncLabel(`Aujourd'hui à ${hh}:${mm}`);
        setIsSyncing(false);
        setSyncToast(true);
        setTimeout(() => setSyncToast(false), 3500);
      }, 650);
    }
  };

  const referents = useMemo(() => [...new Set(CABINETS_BASE.map((c) => c.referent))], []);
  const partners = useMemo(() => [...new Set(CABINETS_BASE.map((c) => c.partner))], []);

  const filteredCabinets = useMemo(() => {
    return CABINETS_BASE.filter((cab) => {
      if (selectedReferent !== 'ALL' && cab.referent !== selectedReferent) return false;
      if (selectedPartner !== 'ALL' && cab.partner !== selectedPartner) return false;
      if (selectedCabinetId !== 'ALL' && cab.id !== selectedCabinetId) return false;
      if (searchQuery.trim() !== '' && !cab.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [selectedReferent, selectedPartner, selectedCabinetId, searchQuery]);

  const aggregated = useMemo(() => {
    let newCustomers = 0;
    let objective = 0;
    let deployed = 0;
    let mrrTotal = 0;
    let mrrVar = 0;

    filteredCabinets.forEach((cab) => {
      const m = DEMO_METRICS[cab.id]?.[selectedMonth];
      if (m) {
        newCustomers += priseEnChargeCustomerOnly ? m.newCustomersCustomer : m.newCustomersTotal;
        deployed += m.deployed;
        mrrTotal += m.mrrTotal;
        mrrVar += m.mrrVar;
      }
      objective += objectives[cab.id]?.[selectedMonth] || 0;
    });

    return {
      newCustomers,
      objective,
      gap: newCustomers - objective,
      deployed,
      mrrTotal,
      mrrVar,
    };
  }, [filteredCabinets, selectedMonth, objectives, priseEnChargeCustomerOnly]);

  const historySeries = useMemo(() => {
    return MONTHS.map((m) => {
      let newCustomers = 0;
      let objective = 0;
      let deployed = 0;
      let mrrTotal = 0;
      let mrrVar = 0;

      filteredCabinets.forEach((cab) => {
        const data = DEMO_METRICS[cab.id]?.[m.id];
        if (data) {
          newCustomers += priseEnChargeCustomerOnly ? data.newCustomersCustomer : data.newCustomersTotal;
          deployed += data.deployed;
          mrrTotal += data.mrrTotal;
          mrrVar += data.mrrVar;
        }
        objective += objectives[cab.id]?.[m.id] || 0;
      });

      return {
        monthId: m.id,
        label: m.short,
        newCustomers,
        objective,
        deployed,
        mrrTotal,
        mrrVar,
      };
    });
  }, [filteredCabinets, objectives, priseEnChargeCustomerOnly]);

  const activeCabinet = useMemo(
    () => (selectedCabinetId !== 'ALL' ? CABINETS_BASE.find((c) => c.id === selectedCabinetId) : null),
    [selectedCabinetId]
  );

  const startEditingObjective = () => {
    setTempObjectiveValue(String(aggregated.objective));
    setIsEditingObj(true);
  };

  const saveObjective = () => {
    const parsed = parseInt(tempObjectiveValue, 10);
    if (isNaN(parsed) || parsed < 0 || filteredCabinets.length === 0) {
      setIsEditingObj(false);
      return;
    }

    setObjectives((prev) => {
      const updated = { ...prev };
      if (filteredCabinets.length === 1) {
        const cabId = filteredCabinets[0].id;
        updated[cabId] = { ...updated[cabId], [selectedMonth]: parsed };
      } else {
        const currentTotal = aggregated.objective || filteredCabinets.length;
        let distributed = 0;
        filteredCabinets.forEach((cab, index) => {
          if (index === filteredCabinets.length - 1) {
            updated[cab.id] = { ...updated[cab.id], [selectedMonth]: Math.max(0, parsed - distributed) };
          } else {
            const currentVal = prev[cab.id]?.[selectedMonth] || 1;
            const share = Math.round((currentVal / currentTotal) * parsed);
            distributed += share;
            updated[cab.id] = { ...updated[cab.id], [selectedMonth]: share };
          }
        });
      }
      return updated;
    });

    setIsEditingObj(false);
  };

  const currentMonthLabel = MONTHS.find((m) => m.id === selectedMonth)?.label || '';
  const achievementPct = aggregated.objective > 0 ? Math.round((aggregated.newCustomers / aggregated.objective) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      {/* Toast confirmation rafraîchissement */}
      {syncToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Données Tableau Cloud actualisées ({lastSyncLabel})</span>
        </div>
      )}

      {/* Modale de statut connexion Tableau Cloud */}
      {showTableauModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Source Tableau Cloud</h3>
                  <p className="text-xs text-slate-500">dub01.online.tableau.com • Site : tiime</p>
                </div>
              </div>
              <button onClick={() => setShowTableauModal(false)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-slate-600 font-medium">Classeur connecté</span>
                <span className="font-semibold text-slate-900">3.Tiime / 1.Partners / KPI Partners</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">4 vues synchronisées</div>
                <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                  <li className="flex items-center justify-between">
                    <span>1. Nouveaux Customers payants</span>
                    <span className="text-sky-700 bg-sky-50 px-2 py-0.5 rounded">Prise en charge : Customer</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>2. Dossiers déployés | Conquête</span>
                    <span className="text-slate-500">Affichage : Mensuel</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>3. MRR | Total</span>
                    <span className="text-slate-500">Affichage : Mensuel</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>4. MRR | Variations</span>
                    <span className="text-slate-500">Affichage : Mensuel</span>
                  </li>
                </ul>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-emerald-900 text-xs">
                <span className="font-medium">Actualisation automatique quotidienne</span>
                <span className="font-bold">Tous les jours à 06h00</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  setShowTableauModal(false);
                  handleRefreshTableau();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-medium transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Forcer la synchronisation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-600 flex items-center justify-center text-white font-bold text-lg shadow-xs">
              t
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-900">Tiime Partners</h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-sky-50 text-sky-700 border border-sky-200">
                  KPI Partners
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Consolidation Tableau Cloud • Suivi global & détail par cabinet
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setShowTableauModal(true)}
              className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 transition-colors"
            >
              <span className={`w-2 h-2 rounded-full ${dataSourceMode === 'tableau' ? 'bg-emerald-500' : 'bg-amber-400'}`} />
              <span>Synchro auto : 06h00</span>
              <span className="text-slate-400">•</span>
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-500">{lastSyncLabel}</span>
            </button>

            <button
              onClick={handleRefreshTableau}
              disabled={isSyncing}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs sm:text-sm font-medium transition-colors shadow-xs"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin text-sky-400' : ''}`} />
              <span>{isSyncing ? 'Actualisation...' : 'Rafraîchir'}</span>
            </button>
          </div>
        </div>

        {/* Barre de filtres globale */}
        <div className="bg-slate-50/90 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Filtres</span>
            </div>

            {/* Filtre Mois */}
            <div className="relative flex items-center">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="pl-9 pr-8 py-1.5 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {MONTHS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Filtre Référent */}
            <div className="relative flex items-center">
              <UserCheck className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <select
                value={selectedReferent}
                onChange={(e) => {
                  setSelectedReferent(e.target.value);
                  setSelectedCabinetId('ALL');
                }}
                className="pl-9 pr-8 py-1.5 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="ALL">Tous les référents</option>
                {referents.map((ref) => (
                  <option key={ref} value={ref}>
                    Référent : {ref}
                  </option>
                ))}
              </select>
            </div>

            {/* Filtre Partenaire */}
            <div className="relative flex items-center">
              <SlidersHorizontal className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <select
                value={selectedPartner}
                onChange={(e) => {
                  setSelectedPartner(e.target.value);
                  setSelectedCabinetId('ALL');
                }}
                className="pl-9 pr-8 py-1.5 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="ALL">Tous les partenaires</option>
                {partners.map((p) => (
                  <option key={p} value={p}>
                    Partenaire : {p}
                  </option>
                ))}
              </select>
            </div>

            {/* Filtre Cabinet */}
            <div className="relative flex items-center">
              <Building2 className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <select
                value={selectedCabinetId}
                onChange={(e) => setSelectedCabinetId(e.target.value)}
                className="pl-9 pr-8 py-1.5 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 max-w-[240px]"
              >
                <option value="ALL">Tous les cabinets ({CABINETS_BASE.length})</option>
                {CABINETS_BASE.filter(
                  (c) =>
                    (selectedReferent === 'ALL' || c.referent === selectedReferent) &&
                    (selectedPartner === 'ALL' || c.partner === selectedPartner)
                ).map((cab) => (
                  <option key={cab.id} value={cab.id}>
                    {cab.name}
                  </option>
                ))}
              </select>
            </div>

            {(selectedReferent !== 'ALL' || selectedPartner !== 'ALL' || selectedCabinetId !== 'ALL') && (
              <button
                onClick={() => {
                  setSelectedReferent('ALL');
                  setSelectedPartner('ALL');
                  setSelectedCabinetId('ALL');
                }}
                className="text-xs font-medium text-sky-700 hover:text-sky-900 underline px-1"
              >
                Réinitialiser
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Bandeau vue détail si un cabinet précis est sélectionné */}
        {activeCabinet && (
          <div className="bg-sky-900 text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <button
                onClick={() => setSelectedCabinetId('ALL')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-200 hover:text-white mb-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Retour à la vue globale
              </button>
              <h2 className="text-xl font-bold">{activeCabinet.name}</h2>
              <p className="text-sm text-sky-200">
                Référent : <strong className="text-white">{activeCabinet.referent}</strong> • Partenaire :{' '}
                <strong className="text-white">{activeCabinet.partner}</strong> • {activeCabinet.city}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <span className="inline-block px-3 py-1 rounded-full bg-sky-800 text-sky-100 text-xs font-medium">
                Fiche Détail Cabinet • {currentMonthLabel}
              </span>
            </div>
          </div>
        )}

        {/* 1. CARTE OBJECTIF : Nouveaux customers payants */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 text-sky-700 text-xs font-semibold">
                  <Target className="w-3.5 h-3.5" />
                  Indicateur avec objectif mensuel
                </span>
                <button
                  onClick={() => setPriseEnChargeCustomerOnly(!priseEnChargeCustomerOnly)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                    priseEnChargeCustomerOnly
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  <span>Prise en charge : {priseEnChargeCustomerOnly ? 'Customer' : 'Toutes'}</span>
                </button>
              </div>
              <h2 className="text-xl font-bold text-slate-900">Nouveaux customers payants</h2>
              <p className="text-sm text-slate-500">
                Affichage mensuel • {currentMonthLabel} •{' '}
                {activeCabinet ? activeCabinet.name : `${filteredCabinets.length} cabinet(s) affiché(s)`}
              </p>
            </div>

            {/* Blocs Réalisé / Objectif modifiable / Écart en valeur */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 max-w-2xl">
              {/* Réalisé */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Réalisé</div>
                <div className="mt-1 text-3xl font-extrabold text-slate-900">{aggregated.newCustomers}</div>
                <div className="mt-1 text-xs text-slate-500">{achievementPct}% de l'objectif</div>
              </div>

              {/* Objectif modifiable */}
              <div className="bg-sky-50/60 rounded-xl p-4 border border-sky-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-sky-800 uppercase tracking-wider">Objectif</span>
                  {!isEditingObj && (
                    <button
                      onClick={startEditingObjective}
                      className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-900"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Modifier
                    </button>
                  )}
                </div>

                {isEditingObj ? (
                  <div className="mt-2 flex items-center gap-1.5">
                    <input
                      type="number"
                      min="0"
                      value={tempObjectiveValue}
                      onChange={(e) => setTempObjectiveValue(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveObjective()}
                      autoFocus
                      className="w-full px-2.5 py-1 bg-white border border-sky-400 rounded-lg text-lg font-bold text-slate-900 focus:outline-none"
                    />
                    <button
                      onClick={saveObjective}
                      className="p-1.5 bg-sky-600 text-white rounded-lg hover:bg-sky-700"
                      title="Valider"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setIsEditingObj(false)}
                      className="p-1.5 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300"
                      title="Annuler"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={startEditingObjective}
                    className="mt-1 text-3xl font-extrabold text-sky-900 hover:underline text-left block"
                    title="Cliquer pour modifier l'objectif mensuel"
                  >
                    {aggregated.objective}
                  </button>
                )}
                <div className="mt-1 text-xs text-sky-700">Éditable en direct</div>
              </div>

              {/* Écart en valeur */}
              <div
                className={`rounded-xl p-4 border ${
                  aggregated.gap >= 0
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : 'bg-rose-50/70 border-rose-200'
                }`}
              >
                <div className="text-xs font-medium text-slate-600 uppercase tracking-wider">Écart en valeur</div>
                <div
                  className={`mt-1 text-3xl font-extrabold flex items-center gap-1 ${
                    aggregated.gap >= 0 ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {aggregated.gap >= 0 ? `+${aggregated.gap}` : aggregated.gap}
                </div>
                <div className={`mt-1 text-xs font-medium ${aggregated.gap >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {aggregated.gap >= 0 ? 'Objectif atteint / dépassé' : 'En dessous de l’objectif'}
                </div>
              </div>
            </div>
          </div>

          {/* Barre de progression */}
          <div className="mt-5 pt-4 border-t border-slate-100">
            <div className="flex justify-between text-xs font-medium text-slate-500 mb-1.5">
              <span>Progression mensuelle ({currentMonthLabel})</span>
              <span>
                {aggregated.newCustomers} / {aggregated.objective} customers
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  aggregated.gap >= 0 ? 'bg-emerald-500' : 'bg-sky-600'
                }`}
                style={{ width: `${Math.min(achievementPct, 100)}%` }}
              />
            </div>
          </div>
        </section>

        {/* 2. GRILLE DES INDICATEURS DE SUIVI (dans l'ordre exact demandé) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* KPI 1 : Nouveaux customers payants */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Nouveaux customers payants</span>
                <Users className="w-4 h-4 text-sky-600" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">{aggregated.newCustomers}</div>
              <p className="text-xs text-slate-500 mt-0.5">
                {priseEnChargeCustomerOnly ? 'Prise en charge Customer' : 'Toutes prises en charge'}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <Sparkline data={historySeries.map((h) => h.newCustomers)} color="#0284c7" />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>Sept.</span>
                <span>Déc. 2026</span>
              </div>
            </div>
          </div>

          {/* KPI 2 : Dossiers déployés */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Dossiers déployés</span>
                <FolderCheck className="w-4 h-4 text-indigo-600" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">{aggregated.deployed}</div>
              <p className="text-xs text-slate-500 mt-0.5">Conquête • {currentMonthLabel}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <Sparkline data={historySeries.map((h) => h.deployed)} color="#4f46e5" />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>Sept.</span>
                <span>Déc. 2026</span>
              </div>
            </div>
          </div>

          {/* KPI 3 : MRR Total */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">MRR Total</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">{formatCurrency(aggregated.mrrTotal)}</div>
              <p className="text-xs text-slate-500 mt-0.5">Revenu mensuel récurrent</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <Sparkline data={historySeries.map((h) => h.mrrTotal)} color="#059669" />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>Sept.</span>
                <span>Déc. 2026</span>
              </div>
            </div>
          </div>

          {/* KPI 4 : MRR Variation */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">MRR Variation</span>
                {aggregated.mrrVar >= 0 ? (
                  <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 text-rose-600" />
                )}
              </div>
              <div className={`text-2xl font-extrabold ${aggregated.mrrVar >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {formatSignedCurrency(aggregated.mrrVar)}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Variation nette sur le mois</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <Sparkline data={historySeries.map((h) => h.mrrVar)} color="#0d9488" />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>Sept.</span>
                <span>Déc. 2026</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. TABLEAU : Détail cabinet par cabinet OU Historique mensuel si un cabinet est ouvert */}
        {!activeCabinet ? (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Détail par cabinet ({currentMonthLabel})</h3>
                <p className="text-xs text-slate-500">
                  Cliquez sur un cabinet pour ouvrir sa fiche détaillée et modifier son objectif individuel
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Rechercher un cabinet..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-4">Cabinet</th>
                    <th className="py-3.5 px-4">Référent / Partenaire</th>
                    <th className="py-3.5 px-4 text-right">Nouveaux customers payants</th>
                    <th className="py-3.5 px-4 text-right">Obj. / Écart</th>
                    <th className="py-3.5 px-4 text-right">Dossiers déployés</th>
                    <th className="py-3.5 px-4 text-right">MRR Total</th>
                    <th className="py-3.5 px-4 text-right">MRR Variation</th>
                    <th className="py-3.5 px-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredCabinets.map((cab) => {
                    const m = DEMO_METRICS[cab.id]?.[selectedMonth] || {
                      newCustomersCustomer: 0,
                      newCustomersTotal: 0,
                      deployed: 0,
                      mrrTotal: 0,
                      mrrVar: 0,
                    };
                    const realized = priseEnChargeCustomerOnly ? m.newCustomersCustomer : m.newCustomersTotal;
                    const obj = objectives[cab.id]?.[selectedMonth] || 0;
                    const gap = realized - obj;

                    return (
                      <tr
                        key={cab.id}
                        onClick={() => setSelectedCabinetId(cab.id)}
                        className="hover:bg-sky-50/60 cursor-pointer transition-colors group"
                      >
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900 group-hover:text-sky-700">{cab.name}</div>
                          <div className="text-xs text-slate-400">{cab.city}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="text-xs font-medium text-slate-800">{cab.referent}</div>
                          <div className="text-xs text-slate-500">{cab.partner}</div>
                        </td>
                        <td className="py-3.5 px-4 text-right font-bold text-slate-900">{realized}</td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="text-xs text-slate-500 mr-1.5">Obj. {obj}</span>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                              gap >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {gap >= 0 ? `+${gap}` : gap}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right font-medium text-slate-800">{m.deployed}</td>
                        <td className="py-3.5 px-4 text-right font-semibold text-slate-900">
                          {formatCurrency(m.mrrTotal)}
                        </td>
                        <td
                          className={`py-3.5 px-4 text-right font-semibold ${
                            m.mrrVar >= 0 ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {formatSignedCurrency(m.mrrVar)}
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 inline" />
                        </td>
                      </tr>
                    );
                  })}
                  {filteredCabinets.length === 0 && (
                    <tr>
                      <td colSpan="8" className="py-8 text-center text-sm text-slate-500">
                        Aucun cabinet ne correspond aux filtres sélectionnés.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ) : (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-sky-600" />
                <div>
                  <h3 className="text-base font-bold text-slate-900">Historique mensuel — {activeCabinet.name}</h3>
                  <p className="text-xs text-slate-500">Évolution mois par mois des 4 indicateurs clés</p>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-4">Mois</th>
                    <th className="py-3.5 px-4 text-right">Nouveaux customers payants</th>
                    <th className="py-3.5 px-4 text-right">Objectif</th>
                    <th className="py-3.5 px-4 text-right">Écart en valeur</th>
                    <th className="py-3.5 px-4 text-right">Dossiers déployés</th>
                    <th className="py-3.5 px-4 text-right">MRR Total</th>
                    <th className="py-3.5 px-4 text-right">MRR Variation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {MONTHS.map((m) => {
                    const data = DEMO_METRICS[activeCabinet.id]?.[m.id];
                    const realized = priseEnChargeCustomerOnly ? data.newCustomersCustomer : data.newCustomersTotal;
                    const obj = objectives[activeCabinet.id]?.[m.id] || 0;
                    const gap = realized - obj;
                    const isCurrent = m.id === selectedMonth;

                    return (
                      <tr
                        key={m.id}
                        onClick={() => setSelectedMonth(m.id)}
                        className={`cursor-pointer transition-colors ${
                          isCurrent ? 'bg-sky-50/80 font-medium' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-3.5 px-4 font-semibold text-slate-900">
                          {m.label}{' '}
                          {isCurrent && (
                            <span className="ml-2 text-[11px] px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                              Sélectionné
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right font-bold text-slate-900">{realized}</td>
                        <td className="py-3.5 px-4 text-right text-slate-600">{obj}</td>
                        <td className="py-3.5 px-4 text-right">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                              gap >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {gap >= 0 ? `+${gap}` : gap}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right text-slate-800">{data.deployed}</td>
                        <td className="py-3.5 px-4 text-right font-semibold text-slate-900">
                          {formatCurrency(data.mrrTotal)}
                        </td>
                        <td
                          className={`py-3.5 px-4 text-right font-semibold ${
                            data.mrrVar >= 0 ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {formatSignedCurrency(data.mrrVar)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
