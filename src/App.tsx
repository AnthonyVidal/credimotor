import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
  User, 
  Truck, 
  Calculator, 
  FileCheck, 
  Upload, 
  CheckCircle2, 
  Check,
  ChevronRight, 
  ChevronLeft,
  Search,
  Building2,
  CreditCard,
  Info,
  FileText,
  AlertCircle,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  ShieldAlert,
  PieChart,
  FileSearch,
  FilePlus,
  BarChart3,
  Camera,
  Mail,
  Send,
  ShieldCheck,
  Users,
  Calendar,
  Settings,
  DollarSign,
  Globe,
  Briefcase,
  MapPin,
  Store,
  Layers,
  Activity,
  Database,
  UserPlus,
  Trash2,
  Pencil,
  Edit2,
  ChevronDown,
  MessageSquare,
  Printer,
  ShoppingCart,
  Layout,
  Copy,
  Plus,
  Home,
  Edit3,
  Save,
  ClipboardCheck,
  Eye,
  Download,
  Crown,
  Brain,
  Sparkles,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { AppStep, ClientData, Vehicle, CreditOffer, CreditApplication } from './types';
import { MOCK_CLIENT, VEHICLES, OFFERS } from './constants';

export default function App() {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.QUOTATION_MANAGEMENT);
  const [applications, setApplications] = useState<CreditApplication[]>([
    { id: '12278', client: 'MINERA NUEVO HORIZONTE APURIMAC E.I.R.L.', ruc: '20611072661', vehicle: 'MERCEDES-BENZ AROCS 3345 K 6X4', amount: 165000, status: 'Formalización', date: '2026-03-26', progress: 85 },
    { id: '12279', client: 'CONSTRUCTORA LOS ANDES S.A.C.', ruc: '20554433221', vehicle: 'FUSO CANTER 5T', amount: 45000, status: 'Evaluación', date: '2026-03-28', progress: 40 },
    { id: '12280', client: 'TRANSPORTES RAPIDOS DEL SUR', ruc: '20443322110', vehicle: 'MERCEDES-BENZ ACTROS', amount: 185000, status: 'En Aprobación', date: '2026-03-30', progress: 70 },
  ]);
  const [client, setClient] = useState<ClientData | null>(MOCK_CLIENT);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>(VEHICLES[0]);
  const [selectedOffer, setSelectedOffer] = useState<CreditOffer | null>(OFFERS[0]);
  const [creditType, setCreditType] = useState<'MUTUO' | 'CREDITO DIRECTO' | 'RD Leasing' | 'Refinanciamiento' | null>('MUTUO');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [solicitudId] = useState(`SC-${Math.floor(100000 + Math.random() * 900000)}`);
  const [quotationId, setQuotationId] = useState('0000');
  const [canal, setCanal] = useState('CAMION');
  const [executiveSummaryComplement, setExecutiveSummaryComplement] = useState('');
  const [garantias, setGarantias] = useState<Garantia[]>([]);
  const [garantes, setGarantes] = useState<Garante[]>([]);

  const steps = [
    { id: AppStep.FIORI_QUOTATION, label: 'Cotización', icon: FileText },
    { id: AppStep.QUOTATION_MANAGEMENT, label: 'Gestión', icon: Layers },
    { id: AppStep.OFFERS, label: 'Ofertas', icon: Calculator },
    { id: AppStep.APPLICATION_SUMMARY, label: 'Solicitud', icon: FileCheck },
    { id: AppStep.DOCUMENT_UPLOAD, label: 'Documentos', icon: Upload },
    { id: AppStep.EVALUATION, label: 'Evaluación', icon: BarChart3 },
    { id: AppStep.APPROVAL, label: 'Aprobación', icon: ShieldCheck },
    { id: AppStep.FORMALIZATION, label: 'Formalización', icon: FileCheck },
  ];

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, AppStep.SUCCESS));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, AppStep.FIORI_QUOTATION));

  const getStatusLabel = (step: AppStep) => {
    switch (step) {
      case AppStep.FIORI_QUOTATION: return 'SIMULACIÓN';
      case AppStep.QUOTATION_MANAGEMENT: return 'SIMULACIÓN';
      case AppStep.OFFERS: return 'SIMULACIÓN';
      case AppStep.APPLICATION_SUMMARY: return 'SOLICITUD';
      case AppStep.DOCUMENT_UPLOAD: return 'DOCUMENTOS';
      case AppStep.EVALUATION: return 'EVALUACIÓN';
      case AppStep.APPROVAL: return 'EN APROBACIÓN';
      case AppStep.FORMALIZATION: return 'FORMALIZACIÓN';
      case AppStep.SUCCESS: return 'COMPLETADO';
      default: return 'PENDIENTE';
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 font-sans">
      {/* Top Dark Bar */}
      <div className="h-1.5 bg-[#334155] w-full sticky top-0 z-[60]" />

      {/* Main Header */}
      {currentStep >= AppStep.EVALUATION && currentStep !== AppStep.TRACKING && (
        <header className="sticky top-1.5 z-50 bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between gap-6">
              {/* Left: Client & Status */}
              <div className="flex items-center gap-5 border-r border-slate-100 pr-8 min-w-fit">
                <div className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest text-white transition-colors duration-500
                  ${currentStep === AppStep.SUCCESS ? 'bg-emerald-600' : 
                    getStatusLabel(currentStep) === 'SIMULACIÓN' ? 'bg-amber-500' : 'bg-slate-700'}
                `}>
                  {getStatusLabel(currentStep)}
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    {client?.isVIC && <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />}
                    <h1 className="text-sm font-black text-slate-800 uppercase truncate max-w-[240px] leading-none">
                      {client ? client.razonSocial : 'NUEVA SOLICITUD'}
                    </h1>
                  </div>
                  <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                    <span>{client?.ruc || 'RUC'}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-200" />
                    <span>{solicitudId}</span>
                  </div>
                </div>
              </div>

              {/* Right: Key Info Grid */}
              <div className="flex-1 flex items-center gap-6">
                <button 
                  onClick={() => setCurrentStep(AppStep.TRACKING)}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all shrink-0"
                >
                  <Activity className="w-3.5 h-3.5" />
                  Dashboard
                </button>
                <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded bg-slate-50 flex items-center justify-center border border-slate-100">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">Compañía</p>
                      <p className="text-[10px] font-bold text-slate-700 uppercase truncate">DIVEIMPORT</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                      <User className="w-3.5 h-3.5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">Vendedor</p>
                      <p className="text-[10px] font-bold text-slate-700 uppercase">GROJASI</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">Resp. Finanzas</p>
                      <p className="text-[10px] font-bold text-slate-700 uppercase">SAAVEDRA L.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded bg-slate-50 flex items-center justify-center border border-slate-100">
                      <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">Tipo Crédito</p>
                      <p className="text-[10px] font-bold text-slate-700 uppercase">{creditType || 'MUTUO'}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded bg-slate-50 flex items-center justify-center border border-slate-100">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">Fecha</p>
                      <p className="text-[10px] font-bold text-slate-700 uppercase">30/03/26</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded bg-blue-50 flex items-center justify-center border border-blue-100">
                      <FileText className="w-3.5 h-3.5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">Ficha</p>
                      <p className="text-[10px] font-black text-blue-600 uppercase cursor-pointer hover:underline">0000334449</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-slate-200 p-4 absolute w-full z-40 shadow-lg"
          >
            <div className="space-y-4">
              {client && (
                <div className="flex items-center gap-2 text-slate-700">
                  <Building2 className="w-5 h-5" />
                  <span className="font-medium">{client.razonSocial}</span>
                </div>
              )}
              <div className="text-blue-700 font-semibold">Solicitud: {solicitudId}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className={currentStep === AppStep.FIORI_QUOTATION ? "p-0" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"}>
        {/* Stepper */}
        {currentStep !== AppStep.FIORI_QUOTATION && (
          <div className="mb-8 overflow-x-auto pb-4">
            <div className="flex items-center justify-between min-w-[600px] md:min-w-0 px-4">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                
                return (
                  <div key={step.id} className="flex items-center flex-1 last:flex-none">
                    <div 
                      className="flex flex-col items-center gap-1.5 relative cursor-pointer group"
                      onClick={() => setCurrentStep(step.id)}
                    >
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 z-10
                        ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-110' : 
                          isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}
                        group-hover:scale-110
                      `}>
                        {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                      </div>
                      <span className={`
                        text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-colors
                        ${isActive ? 'text-blue-600' : isCompleted ? 'text-emerald-600' : 'text-slate-400'}
                        group-hover:text-blue-500
                      `}>
                        {step.label}
                      </span>
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="flex-1 h-[2px] mx-4 bg-slate-100 relative overflow-hidden">
                        <motion.div 
                          className="absolute inset-0 bg-emerald-500 origin-left"
                          initial={{ opacity: 0 }}
                          animate={{ scaleX: isCompleted ? 1 : 0, opacity: isCompleted ? 1 : 0 }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className={currentStep === AppStep.FIORI_QUOTATION ? "" : "max-w-6xl mx-auto"}>
          <AnimatePresence mode="wait">
            {currentStep === AppStep.FIORI_QUOTATION && (
              <motion.div key="fiori" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <StepFioriQuotation 
                  quotationId={quotationId}
                  setQuotationId={setQuotationId}
                  canal={canal}
                  setCanal={setCanal}
                  onComplete={(data, vehicle) => { 
                    setClient(data); 
                    setSelectedVehicle(vehicle);
                    nextStep(); 
                  }} 
                />
              </motion.div>
            )}
            {currentStep === AppStep.QUOTATION_MANAGEMENT && (
              <motion.div key="qman" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <StepQuotationManagement 
                  vehicle={selectedVehicle}
                  quotationId={quotationId}
                  onNext={nextStep} 
                  onBack={prevStep} 
                />
              </motion.div>
            )}
            {currentStep === AppStep.OFFERS && (
              <motion.div key="off" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <StepOffers 
                  vehicle={selectedVehicle} 
                  canal={canal}
                  onSelect={(offer) => { setSelectedOffer(offer); nextStep(); }} 
                  onBack={prevStep} 
                />
              </motion.div>
            )}
            {currentStep === AppStep.APPLICATION_SUMMARY && (
              <motion.div key="sum" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
                <StepApplicationSummary 
                  client={client!} 
                  vehicle={selectedVehicle} 
                  offer={selectedOffer!} 
                  onNext={nextStep} 
                  onBack={prevStep} 
                />
              </motion.div>
            )}
            {currentStep === AppStep.DOCUMENT_UPLOAD && (
              <motion.div key="doc" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, y: -20 }}>
                <StepDocumentUpload 
                  onComplete={nextStep} 
                  onBack={prevStep} 
                />
              </motion.div>
            )}
            {currentStep === AppStep.EVALUATION && (
              <motion.div key="eval" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <StepEvaluation 
                  solicitudId={solicitudId}
                  client={client!}
                  vehicle={selectedVehicle}
                  offer={selectedOffer!}
                  garantias={garantias}
                  setGarantias={setGarantias}
                  garantes={garantes}
                  setGarantes={setGarantes}
                  executiveSummaryComplement={executiveSummaryComplement}
                  setExecutiveSummaryComplement={setExecutiveSummaryComplement}
                  creditType={creditType}
                  setCreditType={setCreditType}
                  onNext={nextStep} 
                  onBack={prevStep} 
                />
              </motion.div>
            )}
            {currentStep === AppStep.APPROVAL && (
              <motion.div key="approval" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <StepApproval 
                  solicitudId={solicitudId}
                  creditType={creditType}
                  client={client!}
                  vehicle={selectedVehicle}
                  offer={selectedOffer!}
                  garantias={garantias}
                  garantes={garantes}
                  executiveSummaryComplement={executiveSummaryComplement}
                  onNext={nextStep} 
                  onBack={prevStep} 
                />
              </motion.div>
            )}
            {currentStep === AppStep.FORMALIZATION && (
              <motion.div key="formalization" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <StepFormalization 
                  solicitudId={solicitudId}
                  client={client!}
                  vehicle={selectedVehicle}
                  offer={selectedOffer!}
                  garantias={garantias}
                  garantes={garantes}
                  creditType={creditType}
                  onNext={nextStep} 
                  onBack={prevStep} 
                />
              </motion.div>
            )}
            {currentStep === AppStep.SUCCESS && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <StepSuccess solicitudId={solicitudId} />
              </motion.div>
            )}
            {currentStep === AppStep.TRACKING && (
              <motion.div key="tracking" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <StepTracking 
                  applications={applications}
                  onBack={() => setCurrentStep(AppStep.FORMALIZATION)}
                  onNew={() => setCurrentStep(AppStep.FIORI_QUOTATION)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

interface Garante {
  id: string;
  docIdentidad: string;
  nombresApellidos: string;
  tipoPersona: string;
  tipoOtorgamiento: 'AVAL' | 'FIADOR' | 'GARANTE MOBILIARIO' | 'Fianza Solidaria' | 'Aval Directo';
  direccion: string;
  departamento: string;
  provincia: string;
  distrito: string;
  moneda: string;
  montoFianza: number;
  isHistorical: boolean;
  estadoCivil?: string;
  conyugeNombre?: string;
  conyugeDni?: string;
  separacionBienes?: boolean;
}

interface Garantia {
  id: string;
  type: 'Mobiliaria' | 'Hipotecaria' | 'Seguro de Crédito';
  codGarantia: string;
  tipoBien: string;
  otorgante: string;
  valorConstituido: number;
  valorRealizable: number;
  rango: string;
  propietario: string;
  isHistorical?: boolean;
  placa?: string;
  modelo?: string;
  motor?: string;
  chasis?: string;
  fotos?: string[];
  tasacionSolicitada?: boolean;
  compania?: string;
  poliza?: string;
  vencimiento?: string;
  coberturaSolicitada?: boolean;
  confirmacionAdjunta?: string;
  direccion?: string;
  partida?: string;
}

// --- Components ---
function StepEvaluation({ 
  solicitudId, 
  client, 
  vehicle, 
  offer, 
  garantias, 
  setGarantias, 
  garantes, 
  setGarantes, 
  executiveSummaryComplement,
  setExecutiveSummaryComplement,
  creditType, 
  setCreditType, 
  onNext, 
  onBack 
}: { 
  solicitudId: string, 
  client: ClientData,
  vehicle: Vehicle,
  offer: CreditOffer,
  garantias: Garantia[],
  setGarantias: React.Dispatch<React.SetStateAction<Garantia[]>>,
  garantes: Garante[],
  setGarantes: React.Dispatch<React.SetStateAction<Garante[]>>,
  executiveSummaryComplement: string,
  setExecutiveSummaryComplement: (s: string) => void,
  creditType: 'MUTUO' | 'CREDITO DIRECTO' | 'RD Leasing' | 'Refinanciamiento' | null,
  setCreditType: (type: 'MUTUO' | 'CREDITO DIRECTO' | 'RD Leasing' | 'Refinanciamiento' | null) => void,
  onNext: () => void, 
  onBack: () => void 
}) {
  const [isUploaded, setIsUploaded] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [refinancingSubtype, setRefinancingSubtype] = useState<'Reprogramación' | 'Amortización' | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'cronograma' | 'financiero' | 'marginal' | 'garantias' | 'aval'>('cronograma');
  const [showExecutiveSummaryPreview, setShowExecutiveSummaryPreview] = useState(false);
  const [evaluationType, setEvaluationType] = useState<'financiero' | 'marginal' | 'both'>('both');
  const [activeGarantiaTab, setActiveGarantiaTab] = useState<'mobiliaria' | 'hipotecaria' | 'seguro'>('mobiliaria');
  const [activeFinancieroSubTab, setActiveFinancieroSubTab] = useState<'eeff' | 'sheriff'>('eeff');
  const [isConsolidated, setIsConsolidated] = useState(false);

  // Cronograma States
  const [cronogramaParams, setCronogramaParams] = useState({
    montoFinanciar: offer?.montoFinanciado || 0,
    cuotaInicialPorc: Math.round((offer?.montoInicial || 0) / (vehicle.precio || 1) * 100),
    plazo: offer?.plazo || 48,
    periodoGracia: 0,
    seguro: 185,
    tea: offer?.tea || 12.5,
    fechaVencimiento: '2026-04-26'
  });

  const calculateQuota = () => {
    const r = (cronogramaParams.tea / 100) / 12;
    const n = cronogramaParams.plazo;
    const p = cronogramaParams.montoFinanciar;
    if (r === 0) return (p / n) + cronogramaParams.seguro;
    const quota = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(quota + cronogramaParams.seguro);
  };

  const [eeffData, setEeffData] = useState({
    '2023': { ventas: 3800000, costo: 1500000, utilidadBruta: 2300000, gastosVenta: 400000, gastosAdmin: 600000, otrosIngresos: 50000, utilidadOperativa: 1350000, gastosFinancieros: 100000, ingresosFinancieros: 20000, participaciones: 0, utilidadOrdinaria: 1270000, ingresosExtraCaja: 0, egresosExtraCaja: 0, ingresosExtraSinCaja: 0 },
    '2024': { ventas: 5200000, costo: 2100000, utilidadBruta: 3100000, gastosVenta: 550000, gastosAdmin: 750000, otrosIngresos: 80000, utilidadOperativa: 1880000, gastosFinancieros: 120000, ingresosFinancieros: 35000, participaciones: 0, utilidadOrdinaria: 1795000, ingresosExtraCaja: 0, egresosExtraCaja: 0, ingresosExtraSinCaja: 0 },
    '2025': { ventas: 6754405, costo: 2700000, utilidadBruta: 4054405, gastosVenta: 700000, gastosAdmin: 900000, otrosIngresos: 120000, utilidadOperativa: 2574405, gastosFinancieros: 150000, ingresosFinancieros: 45000, participaciones: 0, utilidadOrdinaria: 2469405, ingresosExtraCaja: 0, egresosExtraCaja: 0, ingresosExtraSinCaja: 0 },
    'preliminar': { ventas: 0, costo: 0, utilidadBruta: 0, gastosVenta: 0, gastosAdmin: 0, otrosIngresos: 0, utilidadOperativa: 0, gastosFinancieros: 0, ingresosFinancieros: 0, participaciones: 0, utilidadOrdinaria: 0, ingresosExtraCaja: 0, egresosExtraCaja: 0, ingresosExtraSinCaja: 0 },
  });

  const calculateEeff = (year: string) => {
    setEeffData(prev => {
      const data = (prev as any)[year];
      const utilidadBruta = Number(data.ventas) - Number(data.costo);
      const utilidadOperativa = utilidadBruta - Number(data.gastosVenta) - Number(data.gastosAdmin) + Number(data.otrosIngresos);
      const utilidadOrdinaria = utilidadOperativa - Number(data.gastosFinancieros) + Number(data.ingresosFinancieros) - Number(data.participaciones);
      
      return {
        ...prev,
        [year]: {
          ...data,
          utilidadBruta,
          utilidadOperativa,
          utilidadOrdinaria
        }
      };
    });
  };

  const handleEeffChange = (year: string, field: string, value: number) => {
    setEeffData(prev => ({
      ...prev,
      [year]: {
        ...(prev as any)[year],
        [field]: value
      }
    }));
  };

  useEffect(() => {
    if (isConsolidated) {
      // Simulate consolidation by adding 15% to all values
      setEeffData(prev => {
        const newData = { ...prev };
        Object.keys(newData).forEach(year => {
          const yearData = { ...(newData as any)[year] };
          Object.keys(yearData).forEach(field => {
            yearData[field] = Math.round(yearData[field] * 1.15);
          });
          (newData as any)[year] = yearData;
        });
        return newData;
      });
      toast.info('Información consolidada con empresas relacionadas (+15%)');
    } else {
      // Reset to original values (simplified simulation)
      setEeffData({
        '2023': { ventas: 3800000, costo: 1500000, utilidadBruta: 2300000, gastosVenta: 400000, gastosAdmin: 600000, otrosIngresos: 50000, utilidadOperativa: 1350000, gastosFinancieros: 100000, ingresosFinancieros: 20000, participaciones: 0, utilidadOrdinaria: 1270000, ingresosExtraCaja: 0, egresosExtraCaja: 0, ingresosExtraSinCaja: 0 },
        '2024': { ventas: 5200000, costo: 2100000, utilidadBruta: 3100000, gastosVenta: 550000, gastosAdmin: 750000, otrosIngresos: 80000, utilidadOperativa: 1880000, gastosFinancieros: 120000, ingresosFinancieros: 35000, participaciones: 0, utilidadOrdinaria: 1795000, ingresosExtraCaja: 0, egresosExtraCaja: 0, ingresosExtraSinCaja: 0 },
        '2025': { ventas: 6754405, costo: 2700000, utilidadBruta: 4054405, gastosVenta: 700000, gastosAdmin: 900000, otrosIngresos: 120000, utilidadOperativa: 2574405, gastosFinancieros: 150000, ingresosFinancieros: 45000, participaciones: 0, utilidadOrdinaria: 2469405, ingresosExtraCaja: 0, egresosExtraCaja: 0, ingresosExtraSinCaja: 0 },
        'preliminar': { ventas: 0, costo: 0, utilidadBruta: 0, gastosVenta: 0, gastosAdmin: 0, otrosIngresos: 0, utilidadOperativa: 0, gastosFinancieros: 0, ingresosFinancieros: 0, participaciones: 0, utilidadOrdinaria: 0, ingresosExtraCaja: 0, egresosExtraCaja: 0, ingresosExtraSinCaja: 0 },
      });
    }
  }, [isConsolidated]);

  // Marginal Report States
  const [marginalSegment, setMarginalSegment] = useState<'Camión' | 'Bus' | 'Línea Amarilla'>('Camión');
  const [marginalRutaOrigen, setMarginalRutaOrigen] = useState('LIMA');
  const [marginalRutaDestino, setMarginalRutaDestino] = useState('AREQUIPA');
  const [marginalMandante, setMarginalMandante] = useState('');
  const [marginalActividad, setMarginalActividad] = useState('Transporte de Concentrados');
  const [marginalKilometraje, setMarginalKilometraje] = useState(1020);
  const [marginalCombustible, setMarginalCombustible] = useState(1250);
  const [marginalMantenimiento, setMarginalMantenimiento] = useState(1800);
  const [marginalEgresos, setMarginalEgresos] = useState({
    chofer: 450,
    terramoza: 380,
    peajes: 320,
    leasing: 2100,
    otros: 2450
  });

  const totalEgresos = marginalCombustible + marginalMantenimiento + marginalEgresos.chofer + marginalEgresos.terramoza + marginalEgresos.peajes + marginalEgresos.leasing + marginalEgresos.otros;

  // Mock distance and cost calculation
  useEffect(() => {
    if (marginalRutaOrigen && marginalRutaDestino) {
      // Simple hash-based distance simulation for demo
      const combined = (marginalRutaOrigen + marginalRutaDestino).toLowerCase();
      let distance = 0;
      for (let i = 0; i < combined.length; i++) distance += combined.charCodeAt(i);
      distance = (distance % 800) + 200; // Random distance between 200 and 1000 KM
      
      setMarginalKilometraje(distance);
      
      // Fuel proposal: ~S/ 12 per KM (simulated)
      setMarginalCombustible(distance * 12 * 12); // 12 trips
      
      // Maintenance proposal based on segment and distance
      const maintenanceRates = {
        'Camión': 1.5,
        'Bus': 1.2,
        'Línea Amarilla': 2.5
      };
      setMarginalMantenimiento(Math.round(distance * 12 * maintenanceRates[marginalSegment]));
    } else {
      setMarginalKilometraje(0);
      setMarginalCombustible(0);
      setMarginalMantenimiento(0);
    }
  }, [marginalRutaOrigen, marginalRutaDestino, marginalSegment]);
  
  const [showGarantiaForm, setShowGarantiaForm] = useState(false);
  const [showGarantiaSelector, setShowGarantiaSelector] = useState(false);
  const [showGaranteForm, setShowGaranteForm] = useState(false);
  const [showGaranteSelector, setShowGaranteSelector] = useState(false);
  const [editingGarantiaId, setEditingGarantiaId] = useState<string | null>(null);
  const [currentGarantia, setCurrentGarantia] = useState<Garantia>({
    id: '',
    type: 'Mobiliaria',
    codGarantia: '',
    tipoBien: 'Bien Propio',
    otorgante: 'Deudor',
    valorConstituido: 0,
    valorRealizable: 0,
    rango: '1ER',
    propietario: '',
    placa: '',
    modelo: '',
    motor: '',
    chasis: '',
    fotos: [],
    tasacionSolicitada: false,
    coberturaSolicitada: false
  });

  const [editingGaranteId, setEditingGaranteId] = useState<string | null>(null);
  
  // Current Garante Form State
  const [currentGarante, setCurrentGarante] = useState<Garante>({
    id: '',
    docIdentidad: '',
    nombresApellidos: '',
    tipoPersona: 'Persona Natural',
    tipoOtorgamiento: 'AVAL',
    direccion: '',
    departamento: '',
    provincia: '',
    distrito: '',
    moneda: 'USD',
    montoFianza: 0,
    isHistorical: false,
    estadoCivil: 'Soltero',
    conyugeNombre: '',
    conyugeDni: '',
    separacionBienes: false
  });

  const [isAvalLoading, setIsAvalLoading] = useState(false);

  const aiRecommendation = {
    status: 'RECOMENDADO',
    score: 'A1',
    reason: 'El cliente presenta una sólida estructura financiera con flujos de caja proyectados que cubren holgadamente el servicio de deuda.',
    missing: [
      { item: 'Garantía Mobiliaria', detail: 'Se recomienda incrementar la cobertura de garantía mobiliaria en un 10% adicional para mitigar riesgos de mercado.' },
      { item: 'Documentación', detail: 'Pendiente validación de contratos de adjudicación para fortalecer la proyección de ingresos.' }
    ]
  };

  const handleDniChange = (val: string) => {
    setCurrentGarante(prev => ({ ...prev, docIdentidad: val }));
    if (val.length === 8 || val.length === 11) {
      setIsAvalLoading(true);
      // Simulate API call to RENIEC/SUNAT and Historical check
      setTimeout(() => {
        const history: Record<string, Partial<Garante>> = {
          '12345678': {
            nombresApellidos: 'JUAN PEREZ GARCIA',
            tipoPersona: 'Persona Natural',
            direccion: 'AV. LOS PINOS 123',
            departamento: 'LIMA',
            provincia: 'LIMA',
            distrito: 'MIRAFLORES',
            moneda: 'USD',
            estadoCivil: 'Casado',
            conyugeNombre: 'MARIA LOPEZ',
            conyugeDni: '87654321',
            isHistorical: true
          },
          '20123456789': {
            nombresApellidos: 'TRANSPORTES LOGISTICOS S.A.C.',
            tipoPersona: 'Persona Jurídica',
            direccion: 'AV. INDUSTRIAL 456',
            departamento: 'LIMA',
            provincia: 'LIMA',
            distrito: 'ATE',
            moneda: 'USD',
            isHistorical: true
          }
        };

        // Calculate auto-proposed montoFianza: (cuota * plazo) * 1.1
        let autoMonto = 0;
        if (offer) {
          autoMonto = Math.round((offer.cuotaMensual * offer.plazo) * 1.1);
        }

        if (history[val]) {
          const data = history[val];
          setCurrentGarante(prev => ({
            ...prev,
            nombresApellidos: data.nombresApellidos || '',
            tipoPersona: data.tipoPersona || (val.length === 11 ? 'Persona Jurídica' : 'Persona Natural'),
            direccion: data.direccion || '',
            departamento: data.departamento || '',
            provincia: data.provincia || '',
            distrito: data.distrito || '',
            moneda: data.moneda || 'USD',
            montoFianza: autoMonto || data.montoFianza || 0,
            estadoCivil: data.estadoCivil || 'Soltero',
            conyugeNombre: data.conyugeNombre || '',
            conyugeDni: data.conyugeDni || '',
            isHistorical: true
          }));
          toast.success(`Datos de ${val.length === 11 ? 'SUNAT' : 'RENIEC'} obtenidos correctamente`);
        } else {
          // Mock RENIEC/SUNAT auto-fill for new DNI/RUC
          setCurrentGarante(prev => ({
            ...prev,
            nombresApellidos: val.length === 11 ? 'NUEVA EMPRESA SUNAT' : 'NUEVO USUARIO RENIEC',
            tipoPersona: val.length === 11 ? 'Persona Jurídica' : 'Persona Natural',
            montoFianza: autoMonto,
            isHistorical: false
          }));
          toast.success(`Datos de ${val.length === 11 ? 'SUNAT' : 'RENIEC'} obtenidos correctamente`);
        }
        setIsAvalLoading(false);
      }, 1500);
    }
  };

  const handleConyugeDniChange = (val: string) => {
    setCurrentGarante(prev => ({ ...prev, conyugeDni: val }));
    if (val.length === 8) {
      setIsAvalLoading(true);
      setTimeout(() => {
        setCurrentGarante(prev => ({
          ...prev,
          conyugeNombre: 'MARIA ELENA LOPEZ RUIZ',
          direccion: 'AV. LOS PINOS 123, MIRAFLORES' // Update address based on spouse if needed
        }));
        setIsAvalLoading(false);
        toast.success("Datos del cónyuge obtenidos de RENIEC");
      }, 1200);
    }
  };

  // Mock Historical Data for Selectors
  const historicalAvales: Garante[] = [
    { id: 'h1', docIdentidad: '46821247', nombresApellidos: 'SLYN EVER GALLARDO VILLEGAS', tipoPersona: 'Natural', tipoOtorgamiento: 'FIADOR', direccion: 'JR CAMINO REAL #219 URB EL AMAUTA', departamento: 'CAJAMARCA', provincia: 'CAJAMARCA', distrito: 'CAJAMARCA', moneda: 'US$', montoFianza: 448000, isHistorical: true },
    { id: 'h2', docIdentidad: '10203040', nombresApellidos: 'EMPRESA TRANSPORTE SAC', tipoPersona: 'Jurídica', tipoOtorgamiento: 'Aval Directo', direccion: 'AV. INDUSTRIAL 500', departamento: 'LIMA', provincia: 'LIMA', distrito: 'ATE', moneda: 'US$', montoFianza: 120000, isHistorical: true },
  ];

  const historicalGarantias: Garantia[] = [
    { id: 'gm1', type: 'Mobiliaria', codGarantia: '0000007943', tipoBien: 'Ajeno/ Futuro', otorgante: 'Deudor', valorConstituido: 280000.01, valorRealizable: 224000.01, rango: '1ER', propietario: 'GALENA CONTRATISTAS GENERALES MINERIA Y CONSTRUCCION S.R.L.', isHistorical: true },
    { id: 'gm2', type: 'Mobiliaria', codGarantia: '0000007944', tipoBien: 'Ajeno/ Futuro', otorgante: 'Deudor', valorConstituido: 280000.01, valorRealizable: 224000.01, rango: '1ER', propietario: 'GALENA CONTRATISTAS GENERALES MINERIA Y CONSTRUCCION S.R.L.', isHistorical: true },
    { id: 'gm3', type: 'Mobiliaria', codGarantia: '0000007945', tipoBien: 'Bien Propio', otorgante: 'Deudor', valorConstituido: 184000, valorRealizable: 184000, rango: '2DO', propietario: 'GALENA CONTRATISTAS GENERALES MINERIA Y CONSTRUCCION S.R.L.', isHistorical: true },
    { id: 'gh1', type: 'Hipotecaria', codGarantia: '0000008001', tipoBien: 'Inmueble', otorgante: 'Tercero', valorConstituido: 500000, valorRealizable: 400000, rango: '1ER', propietario: 'INVERSIONES INMOBILIARIAS SAC', isHistorical: true },
    { id: 'sc1', type: 'Seguro de Crédito', compania: 'PACIFICO SEGUROS', poliza: 'POL-123456', vencimiento: '2026-12-31', valorConstituido: 100000, valorRealizable: 100000, propietario: 'DIVEIMPORT S.A.', isHistorical: true, tipoBien: 'Seguro', codGarantia: '0000009001', otorgante: 'Deudor', rango: '1ER' },
  ];

  const handleSelectGarantia = (garantia: Garantia) => {
    setCurrentGarantia({
      ...garantia,
      id: '', // New entry for this evaluation
      isHistorical: false
    });
    setEditingGarantiaId(null);
    setShowGarantiaForm(true);
    setShowGarantiaSelector(false);
  };

  const handleSaveGarantia = () => {
    if (editingGarantiaId) {
      setGarantias(prev => prev.map(g => g.id === editingGarantiaId ? { ...currentGarantia, id: editingGarantiaId } : g));
    } else {
      setGarantias(prev => [...prev, { ...currentGarantia, id: Math.random().toString(36).substr(2, 9) }]);
    }
    setShowGarantiaForm(false);
    setEditingGarantiaId(null);
    setCurrentGarantia({
      id: '',
      type: 'Mobiliaria',
      codGarantia: '',
      tipoBien: 'Bien Propio',
      otorgante: 'Deudor',
      valorConstituido: 0,
      valorRealizable: 0,
      rango: '1ER',
      propietario: '',
      placa: '',
      modelo: '',
      motor: '',
      chasis: '',
      fotos: [],
      tasacionSolicitada: false,
      coberturaSolicitada: false
    });
  };

  const handleEditGarantia = (garantia: Garantia) => {
    setCurrentGarantia(garantia);
    setEditingGarantiaId(garantia.id);
    setShowGarantiaForm(true);
  };

  const handleSelectAval = (aval: Garante) => {
    setCurrentGarante({
      ...aval,
      id: '', // New entry for this evaluation
      isHistorical: false
    });
    setEditingGaranteId(null);
    setShowGaranteForm(true);
    setShowGaranteSelector(false);
  };

  const handleSaveGarante = () => {
    if (editingGaranteId) {
      setGarantes(prev => prev.map(g => g.id === editingGaranteId ? { ...currentGarante, id: editingGaranteId } : g));
    } else {
      setGarantes(prev => [...prev, { ...currentGarante, id: Math.random().toString(36).substr(2, 9) }]);
    }
    setShowGaranteForm(false);
    setEditingGaranteId(null);
    setCurrentGarante({
      id: '',
      docIdentidad: '',
      nombresApellidos: '',
      tipoPersona: 'Persona Natural',
      tipoOtorgamiento: 'AVAL',
      direccion: '',
      departamento: '',
      provincia: '',
      distrito: '',
      moneda: 'USD',
      montoFianza: 0,
      isHistorical: false
    });
  };

  const handleEditGarante = (garante: Garante) => {
    setCurrentGarante(garante);
    setEditingGaranteId(garante.id);
    setShowGaranteForm(true);
  };

  const handleDeleteGarante = (id: string) => {
    setGarantes(prev => prev.filter(g => g.id !== id));
  };

  const handleStartAnalysis = () => {
    // Skip the loading timer as requested by the user
    setIsAnalyzing(false);
    setIsUploaded(true);
    if (activeFinancieroSubTab === 'eeff') {
      calculateEeff('preliminar');
    }
    toast.success('Evaluación iniciada correctamente');
  };

  const chartData = [
    { year: '2022', ventas: 3500000, ingresos: 3200000 },
    { year: '2023', ventas: 3800000, ingresos: 3600000 },
    { year: '2024', ventas: 5200000, ingresos: 4800000 },
    { year: '2025', ventas: 6754405, ingresos: 6754405 },
  ];

  if (evaluationType === 'both' && !isUploaded && !isAnalyzing) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-12 text-center max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="mb-12">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Configuración de Evaluación</h2>
            <p className="text-slate-500 mt-2">Confirme el tipo de crédito para iniciar el análisis multidimensional.</p>
          </div>

          <div className="mb-12">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Tipo de Crédito</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['MUTUO', 'CREDITO DIRECTO', 'RD Leasing', 'Refinanciamiento'].map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setCreditType(type as any);
                    if (type !== 'Refinanciamiento') setRefinancingSubtype(null);
                  }}
                  className={`
                    px-4 py-6 rounded-3xl font-black text-[10px] uppercase tracking-widest transition-all border-2 flex flex-col items-center gap-3
                    ${creditType === type 
                      ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-200' 
                      : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200 hover:text-slate-600'}
                  `}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${creditType === type ? 'bg-white/20' : 'bg-slate-50'}`}>
                    <CreditCard className="w-5 h-5" />
                  </div>
                  {type}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {creditType === 'Refinanciamiento' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-12 overflow-hidden"
              >
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Subtipo de Refinanciamiento</h3>
                <div className="flex justify-center gap-4">
                  {['Reprogramación', 'Amortización'].map((subtype) => (
                    <button
                      key={subtype}
                      onClick={() => setRefinancingSubtype(subtype as any)}
                      className={`
                        px-8 py-4 rounded-2xl font-bold text-xs transition-all border-2
                        ${refinancingSubtype === subtype 
                          ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-100' 
                          : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200'}
                      `}
                    >
                      {subtype}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-center">
            <button 
              onClick={handleStartAnalysis}
              disabled={!creditType || (creditType === 'Refinanciamiento' && !refinancingSubtype)}
              className="bg-blue-700 hover:bg-blue-800 text-white px-12 py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-200 transition-all disabled:opacity-40 disabled:grayscale"
            >
              Iniciar Evaluación Completa
            </button>
          </div>

          <div className="mt-12 flex justify-center">
            <button onClick={onBack} className="text-slate-400 font-bold hover:text-slate-600 flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> Volver a Documentos
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (evaluationType === 'both' && !isUploaded && isAnalyzing) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-12 text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-black text-slate-900">Procesando Análisis Financiero</h2>
          <p className="text-slate-500 mt-1">Utilizando los Estados Financieros y DJ cargados en el paso de Documentos.</p>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-center gap-3 text-blue-700 font-bold">
            <Activity className="w-6 h-6 animate-pulse" />
            <span>Calculando Ratios y Score de Riesgo...</span>
          </div>
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden shadow-inner">
            <motion.div 
              className="bg-blue-600 h-full" 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Extrayendo Datos</span>
            <span>{progress}%</span>
            <span>Generando Reporte</span>
          </div>
        </div>

        <div className="mt-12 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-3 text-left">
          <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <p className="text-xs text-blue-700 leading-relaxed">
            Nuestro motor de IA está analizando la consistencia entre las Declaraciones Juradas y los EE.FF. de corte para determinar la capacidad de pago real.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Executive Summary Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-blue-100 text-blue-700 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">Análisis Finalizado</span>
            <span className="text-slate-300">|</span>
            <span className="bg-slate-100 text-slate-700 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">Tipo: {creditType}</span>
            <span className="text-slate-300">|</span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Expediente: {solicitudId}</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Resumen Ejecutivo de Riesgos</h2>
          <p className="text-sm text-slate-500">Evaluación multidimensional basada en Reporte Tributario y Capacidad Operativa.</p>
        </div>
        <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dictamen IA</p>
            <p className={`text-lg font-black uppercase tracking-tighter ${aiRecommendation.status === 'RECOMENDADO' ? 'text-green-600' : 'text-amber-600'}`}>
              {aiRecommendation.status === 'RECOMENDADO' ? 'APROBACIÓN RECOMENDADA' : 'REVISIÓN REQUERIDA'}
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${aiRecommendation.status === 'RECOMENDADO' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
            {aiRecommendation.status === 'RECOMENDADO' ? <CheckCircle2 className="w-7 h-7" /> : <AlertTriangle className="w-7 h-7" />}
          </div>
        </div>
      </div>

      {/* AI Insights Panel */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Brain className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight">AI Insights & Recomendaciones</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-blue-100 text-sm leading-relaxed font-medium italic">
                "{aiRecommendation.reason}"
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                  <p className="text-[8px] font-black text-blue-200 uppercase tracking-widest">Score IA</p>
                  <p className="text-xl font-black">{aiRecommendation.score}</p>
                </div>
                <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                  <p className="text-[8px] font-black text-blue-200 uppercase tracking-widest">Riesgo</p>
                  <p className="text-xl font-black">MÍNIMO</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
              <h4 className="text-[10px] font-black text-blue-200 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <AlertCircle className="w-3 h-3" /> Puntos de Mejora para Aprobación
              </h4>
              <div className="space-y-4">
                {aiRecommendation.missing.map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                    <div>
                      <p className="text-xs font-black text-white uppercase tracking-tight">{item.item}</p>
                      <p className="text-[10px] text-blue-100 leading-relaxed mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200 overflow-x-auto no-scrollbar">
        {[
          { id: 'cronograma', label: 'Cronograma', icon: Calculator },
          { id: 'financiero', label: 'Análisis Financiero', icon: BarChart3 },
          { id: 'marginal', label: 'Informe Marginal', icon: FileText },
          { id: 'garantias', label: 'Garantía Vigente', icon: ShieldCheck },
          { id: 'aval', label: 'Aval/Fiador', icon: Users },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all whitespace-nowrap flex-1 justify-center
              ${activeSubTab === tab.id ? 'bg-blue-700 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}
            `}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
        <div className="w-px bg-slate-200 mx-2" />
        <button 
          onClick={() => { setEvaluationType('both'); setIsUploaded(false); setIsAnalyzing(false); }}
          className="flex items-center gap-2 px-4 py-3 rounded-lg font-bold text-[10px] text-slate-400 hover:text-blue-600 transition-all uppercase tracking-widest"
        >
          <Settings className="w-3 h-3" /> Reiniciar
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeSubTab === 'cronograma' && (
          <motion.div 
            key="cronograma"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
                  <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4">Ajuste de Condiciones</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Monto a Financiar ($)</label>
                      <input 
                        type="number" 
                        value={cronogramaParams.montoFinanciar}
                        onChange={(e) => setCronogramaParams(prev => ({ ...prev, montoFinanciar: Number(e.target.value) }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-black text-slate-900 focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">% Cuota Inicial</label>
                      <input 
                        type="number" 
                        value={cronogramaParams.cuotaInicialPorc}
                        onChange={(e) => setCronogramaParams(prev => ({ ...prev, cuotaInicialPorc: Number(e.target.value) }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-black text-slate-900 focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Plazo (Meses)</label>
                        <input 
                          type="number" 
                          value={cronogramaParams.plazo}
                          onChange={(e) => setCronogramaParams(prev => ({ ...prev, plazo: Number(e.target.value) }))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-black text-slate-900 focus:border-blue-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Gracia (Meses)</label>
                        <input 
                          type="number" 
                          value={cronogramaParams.periodoGracia}
                          onChange={(e) => setCronogramaParams(prev => ({ ...prev, periodoGracia: Number(e.target.value) }))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-black text-slate-900 focus:border-blue-500 outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Seguro Mensual ($)</label>
                      <input 
                        type="number" 
                        value={cronogramaParams.seguro}
                        onChange={(e) => setCronogramaParams(prev => ({ ...prev, seguro: Number(e.target.value) }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-black text-slate-900 focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Fecha 1er Vencimiento (FCC)</label>
                      <input 
                        type="date" 
                        value={cronogramaParams.fechaVencimiento}
                        onChange={(e) => setCronogramaParams(prev => ({ ...prev, fechaVencimiento: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-black text-slate-900 focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-blue-700 rounded-2xl p-6 text-white shadow-xl shadow-blue-200">
                  <p className="text-[10px] font-black text-blue-200 uppercase tracking-[0.2em] mb-2">Cuota Mensual Estimada</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black">$ {calculateQuota().toLocaleString()}</span>
                    <span className="text-xs font-bold text-blue-200">/ mes</span>
                  </div>
                  <p className="text-[9px] text-blue-100 mt-4 font-medium leading-relaxed italic">
                    * Cálculo basado en TEA del {cronogramaParams.tea}% y seguro incluido. Sujeto a aprobación final de riesgos.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Proyección de Pagos</h3>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"><Printer className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"><Download className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/50 border-b border-slate-100">
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">N°</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Vencimiento</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Capital</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Interés</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Seguro</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Cuota Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {Array.from({ length: Math.min(cronogramaParams.plazo, 12) }).map((_, i) => (
                        <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                          <td className="px-6 py-4 text-xs font-bold text-slate-400">{i + 1}</td>
                          <td className="px-6 py-4 text-xs font-black text-slate-700">
                            {(() => {
                              const baseDate = new Date(cronogramaParams.fechaVencimiento);
                              baseDate.setMonth(baseDate.getMonth() + i);
                              return baseDate.toLocaleDateString();
                            })()}
                          </td>
                          <td className="px-6 py-4 text-xs font-bold text-slate-600 text-right">
                            $ {(calculateQuota() * 0.7).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                          <td className="px-6 py-4 text-xs font-bold text-slate-600 text-right">
                            $ {(calculateQuota() * 0.2).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                          <td className="px-6 py-4 text-xs font-bold text-slate-600 text-right">
                            $ {cronogramaParams.seguro.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                          <td className="px-6 py-4 text-xs font-black text-blue-600 text-right">
                            $ {calculateQuota().toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                        </tr>
                      ))}
                      {cronogramaParams.plazo > 12 && (
                        <tr>
                          <td colSpan={6} className="px-6 py-4 text-center text-[10px] font-black text-slate-300 uppercase tracking-widest italic">
                            ... y {cronogramaParams.plazo - 12} cuotas adicionales ...
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeSubTab === 'financiero' && (
          <motion.div 
            key="financiero"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Sub-navigation for Financial Analysis */}
            <div className="flex gap-4 mb-6">
              <button 
                onClick={() => setActiveFinancieroSubTab('eeff')}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all border-2
                  ${activeFinancieroSubTab === 'eeff' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'}
                `}
              >
                EE.FF Histórica
              </button>
              <button 
                onClick={() => setActiveFinancieroSubTab('sheriff')}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all border-2
                  ${activeFinancieroSubTab === 'sheriff' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'}
                `}
              >
                Información Financiera
              </button>
            </div>

            {activeFinancieroSubTab === 'sheriff' ? (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#0F172A] p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <ShieldAlert className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold">Información Financiera</h2>
                      <p className="text-xs text-slate-400">EMPRESA DE SERVICIOS DE TRANSPORTE LUZ DE LUNA E.I.R.L.</p>
                    </div>
                  </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Fecha de Análisis</p>
                  <p className="text-sm font-bold">30 de marzo de 2026</p>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                {/* Indicators and Risk Score */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center gap-2 mb-4">
                      <PieChart className="w-5 h-5 text-blue-600" />
                      <h3 className="font-bold text-slate-900">Indicadores Clave y Ratios</h3>
                    </div>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-slate-100">
                            <th className="text-left py-3 font-bold text-slate-400 uppercase text-[10px] tracking-widest">Ratio / Indicador</th>
                            <th className="text-center py-3 font-bold text-slate-400 uppercase text-[10px] tracking-widest">2025</th>
                            <th className="text-center py-3 font-bold text-slate-400 uppercase text-[10px] tracking-widest">2024</th>
                            <th className="text-center py-3 font-bold text-slate-400 uppercase text-[10px] tracking-widest">Estado</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          <tr>
                            <td className="py-3 font-medium text-slate-700">Liquidez Corriente</td>
                            <td className="text-center font-bold text-slate-900 font-mono">1.45</td>
                            <td className="text-center font-bold text-slate-900 font-mono">1.20</td>
                            <td className="text-center"><div className="w-2 h-2 bg-green-500 rounded-full mx-auto" /></td>
                          </tr>
                          <tr>
                            <td className="py-3 font-medium text-slate-700">Leverage (Veces)</td>
                            <td className="text-center font-bold text-green-600 font-mono">0.22</td>
                            <td className="text-center font-bold text-green-600 font-mono">0.30</td>
                            <td className="text-center"><div className="w-2 h-2 bg-green-500 rounded-full mx-auto" /></td>
                          </tr>
                          <tr>
                            <td className="py-3 font-medium text-slate-700">Solvencia (Patrimonio/Pasivo)</td>
                            <td className="text-center font-bold text-slate-900 font-mono">3.56</td>
                            <td className="text-center font-bold text-slate-900 font-mono">2.80</td>
                            <td className="text-center"><div className="w-2 h-2 bg-green-500 rounded-full mx-auto" /></td>
                          </tr>
                          <tr>
                            <td className="py-3 font-medium text-slate-700">Margen Bruto (%)</td>
                            <td className="text-center font-bold text-green-600 font-mono">66.00%</td>
                            <td className="text-center font-bold text-green-600 font-mono">59.63%</td>
                            <td className="text-center"><div className="w-2 h-2 bg-green-500 rounded-full mx-auto" /></td>
                          </tr>
                          <tr>
                            <td className="py-3 font-medium text-slate-700">ROE (%)</td>
                            <td className="text-center font-bold text-green-600 font-mono">15.21%</td>
                            <td className="text-center font-bold text-green-600 font-mono">7.98%</td>
                            <td className="text-center"><div className="w-2 h-2 bg-green-500 rounded-full mx-auto" /></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-2xl p-6 text-white space-y-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                    
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold uppercase tracking-widest text-[10px] text-slate-400">Sheriff Risk Score</h3>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[8px] font-bold text-green-400 uppercase">Live Analysis</span>
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                        </div>
                      </div>
                      
                      <div className="text-center py-6 border-b border-white/10">
                        <div className="text-6xl font-black text-yellow-400 mb-2 font-mono">78<span className="text-lg text-white/50">/100</span></div>
                        <div className="inline-block bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-yellow-400/30">
                          Riesgo Moderado Bajo
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { label: 'Cumplimiento Tributario', score: 95, grade: 'A+', color: 'bg-green-400' },
                        { label: 'Situación Económica', score: 82, grade: 'A', color: 'bg-green-400' },
                        { label: 'Contribuciones Essalud', score: 65, grade: 'B', color: 'bg-yellow-400' },
                        { label: 'Historial Crediticio', score: 88, grade: 'A', color: 'bg-green-400' },
                      ].map((item, i) => (
                        <div key={i} className="space-y-1.5">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-slate-400 font-bold uppercase tracking-wider">{item.label}</span>
                            <span className="font-mono font-black text-white">{item.grade}</span>
                          </div>
                          <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${item.score}%` }}
                              transition={{ duration: 1, delay: i * 0.1 }}
                              className={`h-full ${item.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Financial Tables */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm uppercase tracking-wider">
                      <Building2 className="w-4 h-4 text-blue-600" /> Situación Patrimonial (2025)
                    </h3>
                    <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-500">Total Activos</span>
                          <span className="font-bold text-slate-900 font-mono">S/ 6,658,906</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-blue-600 h-full w-full" />
                        </div>
                        
                        <div className="flex justify-between items-center text-xs pt-2">
                          <span className="text-slate-500">Total Pasivo</span>
                          <span className="font-bold text-red-600 font-mono">S/ 1,460,498</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-red-500 h-full w-[22%]" />
                        </div>

                        <div className="flex justify-between items-center text-xs pt-2">
                          <span className="text-slate-500">Total Patrimonio</span>
                          <span className="font-bold text-green-600 font-mono">S/ 5,198,408</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-green-500 h-full w-[78%]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm uppercase tracking-wider">
                      <TrendingUp className="w-4 h-4 text-green-600" /> Desempeño Operativo (2025)
                    </h3>
                    <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Ingresos Totales</p>
                          <p className="text-lg font-black text-slate-900 font-mono">S/ 6,754,405</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Utilidad Neta</p>
                          <p className="text-lg font-black text-green-600 font-mono">S/ 790,729</p>
                        </div>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200 flex justify-between items-center">
                        <span className="text-xs font-medium text-slate-600">Margen Neto</span>
                        <span className="text-xs font-bold text-slate-900 font-mono">11.71%</span>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200 flex justify-between items-center">
                        <span className="text-xs font-medium text-slate-600">EBITDA Estimado</span>
                        <span className="text-xs font-bold text-slate-900 font-mono">S/ 1,250,000</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Chart */}
                <div className="space-y-4">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm uppercase tracking-wider">
                    <BarChart3 className="w-4 h-4 text-blue-600" /> Evolución de Ventas (Histórico)
                  </h3>
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748B' }} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                          cursor={{ fill: '#F1F5F9' }}
                        />
                        <Bar dataKey="ventas" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Ventas Anuales" />
                        <Bar dataKey="ingresos" fill="#10B981" radius={[4, 4, 0, 0]} name="Ingresos Netos" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Analyst Conclusion */}
                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Info className="w-4 h-4 text-blue-600" />
                    <h4 className="text-sm font-bold text-blue-900 uppercase tracking-wider">Conclusión del Análisis Financiero</h4>
                  </div>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    La empresa presenta una estructura patrimonial sólida con un leverage bajo (0.22), lo que indica una alta capacidad de endeudamiento adicional. El crecimiento de ventas del 30% anual se ve respaldado por una mejora en el margen bruto. Se recomienda proceder con la evaluación de garantías.
                  </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                      <Layers className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold uppercase tracking-tight">EE.FF Históricos y Preliminar</h2>
                      <p className="text-xs text-slate-400">Consolidación de Estados Financieros</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Consolidar Relacionadas</span>
                      <button 
                        onClick={() => setIsConsolidated(!isConsolidated)}
                        className={`w-10 h-5 rounded-full transition-all relative ${isConsolidated ? 'bg-blue-500' : 'bg-slate-600'}`}
                      >
                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${isConsolidated ? 'right-1' : 'left-1'}`} />
                      </button>
                    </div>
                    <button 
                      onClick={handleStartAnalysis}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                    >
                      Calcular Indicadores
                    </button>
                  </div>
                </div>

                <div className="p-6 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="p-4 text-[10px] font-black text-slate-500 uppercase tracking-widest border-r border-slate-200">ESTADO DE GANANCIAS Y PERDIDAS</th>
                        <th className="p-4 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest border-r border-slate-200">2023</th>
                        <th className="p-4 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest border-r border-slate-200">2024</th>
                        <th className="p-4 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest border-r border-slate-200">2025</th>
                        <th className="p-4 text-center text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50/50">Preliminar (2026)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { label: 'Ventas Totales', field: 'ventas' },
                        { label: '- Costo de ventas y/o servicios', field: 'costo' },
                        { label: 'Utilidad Bruta', field: 'utilidadBruta', isCalculated: true },
                        { label: '- Gastos de ventas', field: 'gastosVenta' },
                        { label: '- Gastos de administración', field: 'gastosAdmin' },
                        { label: '- Otros ingresos (gastos) operativos', field: 'otrosIngresos' },
                        { label: 'Utilidad Operativa', field: 'utilidadOperativa', isCalculated: true },
                        { label: '- Gastos financieros', field: 'gastosFinancieros' },
                        { label: 'Ingresos financieros', field: 'ingresosFinancieros' },
                        { label: 'Participaciones en relacionadas', field: 'participaciones' },
                        { label: 'Utilidad Ordinaria', field: 'utilidadOrdinaria', isCalculated: true },
                        { label: 'Ingresos extraordinarios con caja', field: 'ingresosExtraCaja' },
                        { label: 'Egresos extraordinarios con caja', field: 'egresosExtraCaja' },
                        { label: 'Ingresos extraordinarios sin caja', field: 'ingresosExtraSinCaja' },
                      ].map((row, idx) => (
                        <tr key={idx} className={row.isCalculated ? 'bg-slate-50/50 font-bold' : ''}>
                          <td className="p-4 text-xs text-slate-700 border-r border-slate-200">{row.label}</td>
                          {['2023', '2024', '2025'].map(year => (
                            <td key={year} className="p-4 text-center font-mono text-xs text-slate-900 border-r border-slate-200">
                              {isConsolidated 
                                ? ((eeffData as any)[year][row.field] * 1.25).toLocaleString('es-PE', { minimumFractionDigits: 2 })
                                : (eeffData as any)[year][row.field].toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                            </td>
                          ))}
                          <td className="p-2 text-center bg-blue-50/30">
                            <input 
                              type="number"
                              value={(eeffData as any).preliminar[row.field]}
                              onChange={(e) => handleEeffChange('preliminar', row.field, parseFloat(e.target.value) || 0)}
                              className="w-full bg-white border border-blue-200 rounded px-2 py-1 text-center font-mono text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                              placeholder="0.00"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeSubTab === 'marginal' && (
          <motion.div 
            key="marginal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
          >
            <div className="bg-orange-600 p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6" />
                <h2 className="text-lg font-bold">Informe Marginal Operativo</h2>
              </div>
              <div className="flex gap-2">
                {['Camión', 'Bus', 'Línea Amarilla'].map((seg) => (
                  <button
                    key={seg}
                    onClick={() => setMarginalSegment(seg as any)}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all ${
                      marginalSegment === seg ? 'bg-white text-orange-600' : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    {seg}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" /> Parámetros de Operación ({marginalSegment})
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ruta Origen</label>
                        <input 
                          type="text" 
                          value={marginalRutaOrigen} 
                          onChange={(e) => setMarginalRutaOrigen(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-orange-500 outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ruta Destino</label>
                        <input 
                          type="text" 
                          value={marginalRutaDestino} 
                          onChange={(e) => setMarginalRutaDestino(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-orange-500 outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mandante (Opcional)</label>
                        <input 
                          type="text" 
                          value={marginalMandante} 
                          onChange={(e) => setMarginalMandante(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-orange-500 outline-none"
                          placeholder="Ej: Minera Las Bambas"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actividad Propia</label>
                        <input 
                          type="text" 
                          value={marginalActividad} 
                          onChange={(e) => setMarginalActividad(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-orange-500 outline-none"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      <div className="p-3 rounded-xl border bg-orange-50 border-orange-100">
                        <p className="text-[10px] font-medium text-slate-500 uppercase">Kilometraje (I/V)</p>
                        <div className="flex items-center gap-1">
                          <input 
                            type="number" 
                            value={marginalKilometraje} 
                            onChange={(e) => setMarginalKilometraje(Number(e.target.value))}
                            className="w-full bg-transparent text-sm font-bold font-mono text-orange-700 outline-none"
                          />
                          <span className="text-[10px] font-bold text-orange-400">KM</span>
                        </div>
                      </div>
                      {[
                        { label: 'Nro. Pasajeros / Viaje', value: '45' },
                        { label: 'Precio Prom. Pasaje', value: 'S/ 85.00' },
                        { label: 'Viajes al Mes (I/V)', value: '12' },
                        { label: 'Nro. de Unidades', value: '2' },
                      ].map((item, idx) => (
                        <div key={idx} className="p-3 rounded-xl border bg-slate-50 border-slate-100">
                          <p className="text-[10px] font-medium text-slate-500 uppercase">{item.label}</p>
                          <p className="text-sm font-bold font-mono text-slate-900">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" /> Egresos Mensuales (Soles)
                  </h3>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                    <table className="w-full text-[10px]">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200">
                          <th className="text-left p-3 font-bold text-slate-500 uppercase tracking-wider">Concepto</th>
                          <th className="text-right p-3 font-bold text-slate-500 uppercase tracking-wider">Costo x Veh/Mes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {[
                          { label: 'Combustible (Auto-propuesto)', value: marginalCombustible, isAuto: true, field: 'combustible' },
                          { label: 'Sueldo Chofer (por viaje)', value: marginalEgresos.chofer, field: 'chofer' },
                          { label: 'Sueldo Terramoza / Ayudante', value: marginalEgresos.terramoza, field: 'terramoza' },
                          { label: 'Peajes (por viaje)', value: marginalEgresos.peajes, field: 'peajes' },
                          { label: 'Mantenimiento (Tabla Interna)', value: marginalMantenimiento, isAuto: true, field: 'mantenimiento' },
                          { label: 'Cuota Leasing (sólo Mutuo)', value: marginalEgresos.leasing, field: 'leasing' },
                          { label: 'Otros Gastos (8% Ingreso)', value: marginalEgresos.otros, field: 'otros' },
                        ].map((item, idx) => (
                          <tr key={idx} className={item.isAuto ? 'bg-blue-50/30' : ''}>
                            <td className="p-3 font-bold text-slate-700">
                              {item.label}
                              {item.isAuto && <span className="ml-2 text-[8px] bg-blue-100 text-blue-600 px-1 py-0.5 rounded uppercase">Sistema</span>}
                            </td>
                            <td className="p-2 text-right">
                              <input 
                                type="number"
                                value={item.value}
                                onChange={(e) => {
                                  const val = parseFloat(e.target.value) || 0;
                                  if (item.field === 'combustible') setMarginalCombustible(val);
                                  else if (item.field === 'mantenimiento') setMarginalMantenimiento(val);
                                  else setMarginalEgresos(prev => ({ ...prev, [item.field]: val }));
                                }}
                                className="w-24 bg-white border border-slate-200 rounded px-2 py-1 text-right font-mono font-bold text-red-600 focus:ring-2 focus:ring-orange-500 outline-none"
                              />
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-orange-50">
                          <td className="p-3 font-black text-orange-800 uppercase">Total Egresos Mensuales</td>
                          <td className="p-3 text-right font-mono font-black text-orange-900">S/ {totalEgresos.toLocaleString()}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" /> Factor por Mes
                  </h3>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full border-2 border-orange-500 bg-orange-500" />
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Fijo</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full border-2 border-slate-300" />
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Variable</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                  <table className="w-full text-[10px]">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200">
                        <th className="text-left p-3 font-bold text-slate-500 uppercase tracking-wider">Concepto</th>
                        <th className="text-right p-3 font-bold text-slate-500 uppercase tracking-wider">Mensual (Prom)</th>
                        <th className="text-right p-3 font-bold text-slate-500 uppercase tracking-wider">Anual (Est.)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="p-3 font-bold text-slate-700">Ingresos Brutos</td>
                        <td className="p-3 text-right font-mono font-bold text-slate-900">S/ 562,867</td>
                        <td className="p-3 text-right font-mono font-bold text-slate-900">S/ 6,754,405</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-slate-700">Costos Operativos</td>
                        <td className="p-3 text-right font-mono font-bold text-red-600">(S/ 382,750)</td>
                        <td className="p-3 text-right font-mono font-bold text-red-600">(S/ 4,593,000)</td>
                      </tr>
                      <tr className="bg-orange-50/50">
                        <td className="p-3 font-black text-orange-800">Margen Operativo</td>
                        <td className="p-3 text-right font-mono font-black text-orange-900">S/ 180,117</td>
                        <td className="p-3 text-right font-mono font-black text-orange-900">S/ 2,161,405</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-slate-700">Cuota Crédito (Est.)</td>
                        <td className="p-3 text-right font-mono font-bold text-blue-600">(S/ 12,450)</td>
                        <td className="p-3 text-right font-mono font-bold text-blue-600">(S/ 149,400)</td>
                      </tr>
                      <tr className="bg-green-50">
                        <td className="p-3 font-black text-green-800">Flujo Neto Libre</td>
                        <td className="p-3 text-right font-mono font-black text-green-900">S/ 167,667</td>
                        <td className="p-3 text-right font-mono font-black text-green-900">S/ 2,012,005</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeSubTab === 'garantias' && (
          <motion.div 
            key="garantias"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              {/* Unified Header & Tabs */}
              <div className="bg-slate-900 px-6 pt-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                      <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-tight">Gestión de Garantías</h3>
                      <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">Respaldo y Cobertura del Crédito</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-1">
                  {[
                    { id: 'mobiliaria', label: 'G. Mobiliaria', icon: Truck, color: 'border-orange-500 text-orange-500' },
                    { id: 'hipotecaria', label: 'G. Hipotecaria', icon: Home, color: 'border-blue-500 text-blue-500' },
                    { id: 'seguro', label: 'Seguro de Crédito', icon: ShieldCheck, color: 'border-green-500 text-green-500' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveGarantiaTab(tab.id as any)}
                      className={`flex items-center gap-2 px-6 py-3 text-xs font-bold transition-all border-b-2 ${
                        activeGarantiaTab === tab.id 
                          ? `${tab.color} bg-white/5` 
                          : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                {activeGarantiaTab === 'mobiliaria' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <Truck className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">Garantías Mobiliarias</h4>
                          <p className="text-[10px] text-slate-500 font-medium uppercase">Vehículos y Bienes Muebles</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setShowGarantiaSelector(true)}
                          className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                        >
                          <Search className="w-3.5 h-3.5" /> Seleccionar
                        </button>
                        <button 
                          onClick={() => {
                            setEditingGarantiaId(null);
                            setCurrentGarantia({
                              id: '',
                              type: 'Mobiliaria',
                              codGarantia: '',
                              tipoBien: 'Bien Propio',
                              otorgante: 'Deudor',
                              valorConstituido: 0,
                              valorRealizable: 0,
                              rango: '1ER',
                              propietario: '',
                              placa: '',
                              modelo: '',
                              motor: '',
                              chasis: '',
                              fotos: [],
                              tasacionSolicitada: false,
                              coberturaSolicitada: false
                            });
                            setShowGarantiaForm(true);
                          }}
                          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                        >
                          <Plus className="w-3.5 h-3.5" /> Adicionar
                        </button>
                      </div>
                    </div>

                    {showGarantiaForm && (
                      <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cod. Garantía</label>
                            <input 
                              type="text" 
                              value={currentGarantia.codGarantia}
                              onChange={(e) => setCurrentGarantia(prev => ({ ...prev, codGarantia: e.target.value }))}
                              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500"
                              placeholder="0000000000"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tipo Bien</label>
                            <select 
                              value={currentGarantia.tipoBien}
                              onChange={(e) => setCurrentGarantia(prev => ({ ...prev, tipoBien: e.target.value }))}
                              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500 appearance-none"
                            >
                              <option>Bien Propio</option>
                              <option>Ajeno/ Futuro</option>
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Otorgante</label>
                            <select 
                              value={currentGarantia.otorgante}
                              onChange={(e) => setCurrentGarantia(prev => ({ ...prev, otorgante: e.target.value }))}
                              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500 appearance-none"
                            >
                              <option>Deudor</option>
                              <option>Tercero</option>
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rango</label>
                            <select 
                              value={currentGarantia.rango}
                              onChange={(e) => setCurrentGarantia(prev => ({ ...prev, rango: e.target.value }))}
                              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500 appearance-none"
                            >
                              <option>1ER</option>
                              <option>2DO</option>
                              <option>3ER</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                                <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-2">
                                  <Truck className="w-4 h-4 text-orange-500" />
                                  Datos SUNARP
                                </h4>
                                <div className="flex gap-2">
                                  <input 
                                    type="text" 
                                    placeholder="PLACA"
                                    value={currentGarantia.placa}
                                    onChange={(e) => setCurrentGarantia(prev => ({ ...prev, placa: e.target.value.toUpperCase() }))}
                                    className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-black w-24 outline-none focus:ring-2 focus:ring-orange-500"
                                  />
                                  <button 
                                    onClick={() => {
                                      if (currentGarantia.placa) {
                                        const proposedValue = Math.round(vehicle.precio * 0.9);
                                        setCurrentGarantia(prev => ({
                                          ...prev,
                                          modelo: vehicle.modelo || 'MERCEDES-BENZ ACTROS 2645',
                                          chasis: 'WDB9634031L' + Math.floor(Math.random() * 100000),
                                          motor: 'OM471LA6-1' + Math.floor(Math.random() * 100000),
                                          partida: '110' + Math.floor(Math.random() * 1000000),
                                          valorConstituido: proposedValue,
                                          valorRealizable: proposedValue * 0.8
                                        }));
                                        toast.success('Datos obtenidos de SUNARP correctamente');
                                      }
                                    }}
                                    className="bg-orange-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold hover:bg-orange-600 transition-all"
                                  >
                                    CONSULTAR
                                  </button>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase">Modelo</label>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 min-h-[36px]">{currentGarantia.modelo || '-'}</p>
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase">Motor</label>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 min-h-[36px] font-mono">{currentGarantia.motor || '-'}</p>
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase">N° Partida</label>
                                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 min-h-[36px] font-mono">{currentGarantia.partida || '-'}</p>
                                </div>
                                <div className="space-y-1 flex flex-col justify-end">
                                  {currentGarantia.partida && (
                                    <button className="flex items-center gap-2 text-[10px] font-bold text-blue-600 hover:text-blue-700 bg-blue-50 p-2 rounded-lg border border-blue-100 transition-all">
                                      <Download className="w-3 h-3" /> BOLETA INFORMATIVA
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Removed Inspección y Tasación as requested */}
                          </div>

                          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                            <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-2 border-b border-slate-100 pb-3">
                              <DollarSign className="w-4 h-4 text-green-500" />
                              Valores y Propietario
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Valor Constituido</label>
                                <div className="relative">
                                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">USD</span>
                                  <input 
                                    type="number" 
                                    value={currentGarantia.valorConstituido}
                                    onChange={(e) => setCurrentGarantia(prev => ({ ...prev, valorConstituido: Number(e.target.value) }))}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-green-500"
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Valor Realizable</label>
                                <div className="relative">
                                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">USD</span>
                                  <input 
                                    type="number" 
                                    value={currentGarantia.valorRealizable}
                                    onChange={(e) => setCurrentGarantia(prev => ({ ...prev, valorRealizable: Number(e.target.value) }))}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-green-500"
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Propietario</label>
                              <input 
                                type="text" 
                                value={currentGarantia.propietario}
                                onChange={(e) => setCurrentGarantia(prev => ({ ...prev, propietario: e.target.value }))}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="Nombre o Razón Social"
                              />
                            </div>
                            <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                              <button 
                                onClick={() => setShowGarantiaForm(false)}
                                className="px-6 py-2 text-sm font-bold text-slate-500 hover:bg-slate-100 rounded-xl transition-all"
                              >
                                Cancelar
                              </button>
                              <button 
                                onClick={handleSaveGarantia}
                                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-2 rounded-xl text-sm font-bold shadow-lg shadow-orange-200 transition-all"
                              >
                                {editingGarantiaId ? 'Actualizar' : 'Guardar'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="overflow-hidden rounded-xl border border-slate-200">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500 border-b border-slate-200">
                            <th className="px-6 py-4 font-bold">Cod. Garantía</th>
                            <th className="px-6 py-4 font-bold">Tipo / Bien</th>
                            <th className="px-6 py-4 font-bold">Placa / Modelo</th>
                            <th className="px-6 py-4 font-bold text-right">Valor Constituido</th>
                            <th className="px-6 py-4 font-bold text-right">Valor Realizable</th>
                            <th className="px-6 py-4 font-bold">Rango</th>
                            <th className="px-6 py-4 font-bold">Propietario</th>
                            <th className="px-6 py-4 font-bold text-center">Acciones</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {garantias.filter(g => g.type === 'Mobiliaria').length === 0 ? (
                            <tr>
                              <td colSpan={8} className="px-6 py-12 text-center">
                                <div className="flex flex-col items-center gap-2 text-slate-400">
                                  <Info className="w-8 h-8 opacity-20" />
                                  <p className="text-sm font-medium">No hay garantías mobiliarias registradas</p>
                                </div>
                              </td>
                            </tr>
                          ) : (
                            garantias.filter(g => g.type === 'Mobiliaria').map((gm) => (
                              <tr key={gm.id} className="hover:bg-slate-50/80 transition-colors text-xs group">
                                <td className="px-6 py-4 font-mono font-bold text-slate-600">{gm.codGarantia}</td>
                                <td className="px-6 py-4">
                                  <div className="flex flex-col">
                                    <span className="font-bold text-slate-900">{gm.tipoBien}</span>
                                    <span className="text-[10px] text-slate-500 uppercase">{gm.otorgante}</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex flex-col">
                                    <span className="font-black text-orange-600">{gm.placa || 'SIN PLACA'}</span>
                                    <span className="text-[10px] text-slate-500 truncate max-w-[150px]">{gm.modelo || '-'}</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 text-right font-mono font-bold text-slate-900">
                                  USD {gm.valorConstituido.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </td>
                                <td className="px-6 py-4 text-right font-mono font-bold text-green-600">
                                  USD {gm.valorRealizable.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </td>
                                <td className="px-6 py-4">
                                  <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md font-bold text-[10px]">{gm.rango}</span>
                                </td>
                                <td className="px-6 py-4">
                                  <p className="text-slate-600 truncate max-w-[180px] font-medium" title={gm.propietario}>{gm.propietario}</p>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                      onClick={() => handleEditGarantia(gm)}
                                      className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                                      title="Editar"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button 
                                      onClick={() => setGarantias(prev => prev.filter(item => item.id !== gm.id))}
                                      className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                      title="Eliminar"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeGarantiaTab === 'hipotecaria' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Home className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">Garantías Hipotecarias</h4>
                          <p className="text-[10px] text-slate-500 font-medium uppercase">Inmuebles y Predios</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setShowGarantiaSelector(true)}
                          className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                        >
                          <Search className="w-3.5 h-3.5" /> Seleccionar
                        </button>
                        <button 
                          onClick={() => {
                            setEditingGarantiaId(null);
                            setCurrentGarantia({
                              id: '',
                              type: 'Hipotecaria',
                              codGarantia: '',
                              tipoBien: 'Inmueble',
                              otorgante: 'Tercero',
                              valorConstituido: 0,
                              valorRealizable: 0,
                              rango: '1ER',
                              propietario: '',
                              direccion: '',
                              partida: ''
                            });
                            setShowGarantiaForm(true);
                          }}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                        >
                          <Plus className="w-3.5 h-3.5" /> Adicionar
                        </button>
                      </div>
                    </div>

                    {showGarantiaForm && (
                      <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                              <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-2 border-b border-slate-100 pb-3">
                                <Home className="w-4 h-4 text-blue-500" />
                                Datos del Inmueble
                              </h4>
                              <div className="space-y-3">
                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dirección</label>
                                  <input 
                                    type="text" 
                                    value={currentGarantia.direccion}
                                    onChange={(e) => setCurrentGarantia(prev => ({ ...prev, direccion: e.target.value }))}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Dirección completa"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">N° Partida Electrónica</label>
                                  <input 
                                    type="text" 
                                    value={currentGarantia.partida}
                                    onChange={(e) => setCurrentGarantia(prev => ({ ...prev, partida: e.target.value }))}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="00000000"
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                              <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-2 border-b border-slate-100 pb-3">
                                <Upload className="w-4 h-4 text-blue-500" />
                                Adjuntar Documentos
                              </h4>
                              <div className="flex gap-4">
                                <button className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-500 p-4 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center gap-2 transition-all">
                                  <FileText className="w-6 h-6 opacity-30" />
                                  <span className="text-[8px] font-bold uppercase">HR / PU</span>
                                </button>
                                <button className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-500 p-4 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center gap-2 transition-all">
                                  <FileText className="w-6 h-6 opacity-30" />
                                  <span className="text-[8px] font-bold uppercase">CRI / PARTIDA</span>
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                              <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-2 border-b border-slate-100 pb-3">
                                <DollarSign className="w-4 h-4 text-green-500" />
                                Valorización
                              </h4>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Valor Comercial</label>
                                  <input 
                                    type="number" 
                                    value={currentGarantia.valorConstituido}
                                    onChange={(e) => setCurrentGarantia(prev => ({ ...prev, valorConstituido: Number(e.target.value) }))}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-green-500"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Valor Realizable</label>
                                  <input 
                                    type="number" 
                                    value={currentGarantia.valorRealizable}
                                    onChange={(e) => setCurrentGarantia(prev => ({ ...prev, valorRealizable: Number(e.target.value) }))}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-green-500"
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                              <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-2 border-b border-slate-100 pb-3">
                                <User className="w-4 h-4 text-slate-500" />
                                Propietario
                              </h4>
                              <input 
                                type="text" 
                                value={currentGarantia.propietario}
                                onChange={(e) => setCurrentGarantia(prev => ({ ...prev, propietario: e.target.value }))}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Nombre o Razón Social"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                          <button onClick={() => setShowGarantiaForm(false)} className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-200 rounded-xl transition-all">Cancelar</button>
                          <button onClick={handleSaveGarantia} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-200 transition-all">Guardar Hipoteca</button>
                        </div>
                      </div>
                    )}

                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 border-b border-slate-200">
                            <th className="px-6 py-4 font-bold">Cod. Garantía</th>
                            <th className="px-6 py-4 font-bold">Tipo / Bien</th>
                            <th className="px-6 py-4 font-bold text-right">Valor Constituido</th>
                            <th className="px-6 py-4 font-bold text-right">Valor Realizable</th>
                            <th className="px-6 py-4 font-bold">Rango</th>
                            <th className="px-6 py-4 font-bold">Propietario</th>
                            <th className="px-6 py-4 font-bold text-center">Acciones</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {garantias.filter(g => g.type === 'Hipotecaria').length === 0 ? (
                            <tr>
                              <td colSpan={7} className="px-6 py-12 text-center">
                                <div className="flex flex-col items-center gap-2 text-slate-400">
                                  <Home className="w-8 h-8 opacity-20" />
                                  <p className="text-sm font-medium">No hay garantías hipotecarias registradas</p>
                                </div>
                              </td>
                            </tr>
                          ) : (
                            garantias.filter(g => g.type === 'Hipotecaria').map((gh) => (
                              <tr key={gh.id} className="hover:bg-slate-50/80 transition-colors group text-xs">
                                <td className="px-6 py-4 font-mono font-bold text-slate-600">{gh.codGarantia}</td>
                                <td className="px-6 py-4">
                                  <div className="flex flex-col">
                                    <span className="font-bold text-slate-800">{gh.tipoBien}</span>
                                    <span className="text-[10px] text-slate-400 uppercase font-medium">{gh.otorgante}</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 text-right font-mono font-bold text-blue-600">
                                  USD {gh.valorConstituido.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </td>
                                <td className="px-6 py-4 text-right font-mono font-bold text-slate-700">
                                  USD {gh.valorRealizable.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </td>
                                <td className="px-6 py-4">
                                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                                    gh.rango === '1ER' ? 'bg-green-100 text-green-700' : 
                                    gh.rango === '2DO' ? 'bg-orange-100 text-orange-700' : 
                                    'bg-slate-100 text-slate-700'
                                  }`}>
                                    {gh.rango} RANGO
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <span className="font-medium text-slate-600 truncate max-w-[150px] block">
                                    {gh.propietario}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                      onClick={() => handleEditGarantia(gh)}
                                      className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-all"
                                      title="Editar"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button 
                                      onClick={() => setGarantias(prev => prev.filter(item => item.id !== gh.id))}
                                      className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-all"
                                      title="Eliminar"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeGarantiaTab === 'seguro' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <ShieldCheck className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">Seguro de Crédito</h4>
                          <p className="text-[10px] text-slate-500 font-medium uppercase">Pólizas de Cobertura</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setShowGarantiaSelector(true)}
                          className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                        >
                          <Search className="w-3.5 h-3.5" /> Seleccionar
                        </button>
                        <button 
                          onClick={() => {
                            setEditingGarantiaId(null);
                            setCurrentGarantia({
                              id: '',
                              type: 'Seguro de Crédito',
                              codGarantia: '',
                              compania: '',
                              valorConstituido: 0,
                              valorRealizable: 0,
                              propietario: 'DIVEIMPORT S.A.'
                            });
                            setShowGarantiaForm(true);
                          }}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                        >
                          <Plus className="w-3.5 h-3.5" /> Adicionar
                        </button>
                      </div>
                    </div>

                    {showGarantiaForm && (
                      <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                            <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-2 border-b border-slate-100 pb-3">
                              <ShieldCheck className="w-4 h-4 text-green-500" />
                              Detalle del Seguro
                            </h4>
                            <div className="space-y-4">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Compañía de Seguros</label>
                                <select 
                                  value={currentGarantia.compania}
                                  onChange={(e) => setCurrentGarantia(prev => ({ ...prev, compania: e.target.value }))}
                                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-green-500 appearance-none"
                                >
                                  <option value="">Seleccione Compañía</option>
                                  <option>PACIFICO SEGUROS</option>
                                  <option>RIMAC SEGUROS</option>
                                  <option>MAPFRE</option>
                                  <option>INSUR</option>
                                </select>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Valor de la Cobertura (USD)</label>
                                <input 
                                  type="number" 
                                  value={currentGarantia.valorConstituido}
                                  onChange={(e) => setCurrentGarantia(prev => ({ ...prev, valorConstituido: Number(e.target.value), valorRealizable: Number(e.target.value) }))}
                                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-green-500"
                                  placeholder="0.00"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                            <h4 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-2 border-b border-slate-100 pb-3">
                              <Upload className="w-4 h-4 text-green-500" />
                              Aprobación de Cobertura
                            </h4>
                            <div className="space-y-4">
                              <p className="text-[10px] text-slate-500">Adjunte el documento de aprobación emitido por la aseguradora.</p>
                              <button className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 p-8 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center gap-2 transition-all">
                                <Upload className="w-8 h-8 opacity-30" />
                                <span className="text-xs font-bold uppercase">Adjuntar Aprobación</span>
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                          <button onClick={() => setShowGarantiaForm(false)} className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-200 rounded-xl transition-all">Cancelar</button>
                          <button onClick={handleSaveGarantia} className="bg-green-600 hover:bg-green-700 text-white px-8 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-green-200">Guardar Seguro</button>
                        </div>
                      </div>
                    )}

                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 border-b border-slate-200">
                            <th className="px-6 py-4 font-bold">Compañía</th>
                            <th className="px-6 py-4 font-bold text-right">Monto Asegurado</th>
                            <th className="px-6 py-4 font-bold text-right">Valor Realizable</th>
                            <th className="px-6 py-4 font-bold text-center">Acciones</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {garantias.filter(g => g.type === 'Seguro de Crédito').length === 0 ? (
                            <tr>
                              <td colSpan={4} className="px-6 py-12 text-center">
                                <div className="flex flex-col items-center gap-2 text-slate-400">
                                  <ShieldCheck className="w-8 h-8 opacity-20" />
                                  <p className="text-sm font-medium">No hay seguros de crédito registrados</p>
                                </div>
                              </td>
                            </tr>
                          ) : (
                            garantias.filter(g => g.type === 'Seguro de Crédito').map((sc) => (
                              <tr key={sc.id} className="hover:bg-slate-50/80 transition-colors group text-xs">
                                <td className="px-6 py-4 font-bold text-slate-800">{sc.compania}</td>
                                <td className="px-6 py-4 text-right font-mono font-bold text-green-600">
                                  USD {sc.valorConstituido.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </td>
                                <td className="px-6 py-4 text-right font-mono font-bold text-slate-700">
                                  USD {sc.valorRealizable.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                      onClick={() => handleEditGarantia(sc)}
                                      className="p-2 text-green-600 bg-green-50 rounded-lg hover:bg-green-100 transition-all"
                                      title="Editar"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button 
                                      onClick={() => setGarantias(prev => prev.filter(item => item.id !== sc.id))}
                                      className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-all"
                                      title="Eliminar"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Selectors Modals */}
            <AnimatePresence>
              {showGarantiaSelector && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden"
                  >
                    <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                      <h3 className="text-xl font-bold">
                        {activeGarantiaTab === 'mobiliaria' ? 'Seleccionar Garantía Mobiliaria' : 
                         activeGarantiaTab === 'hipotecaria' ? 'Seleccionar Garantía Hipotecaria' : 
                         'Seleccionar Seguro de Crédito'}
                      </h3>
                      <button onClick={() => setShowGarantiaSelector(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors"><X className="w-6 h-6" /></button>
                    </div>
                    <div className="p-6">
                      <div className="overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500 border-b border-slate-200">
                              {activeGarantiaTab === 'seguro' ? (
                                <>
                                  <th className="px-4 py-3 font-bold">COMPAÑÍA</th>
                                  <th className="px-4 py-3 font-bold">PÓLIZA</th>
                                </>
                              ) : (
                                <>
                                  <th className="px-4 py-3 font-bold">COD.GARANTÍA</th>
                                  <th className="px-4 py-3 font-bold">TIPO BIEN</th>
                                </>
                              )}
                              <th className="px-4 py-3 font-bold">PROPIETARIO</th>
                              <th className="px-4 py-3 font-bold">VALOR</th>
                              <th className="px-4 py-3 font-bold text-center">ACCIÓN</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {historicalGarantias
                              .filter(g => g.type === (activeGarantiaTab === 'mobiliaria' ? 'Mobiliaria' : 
                                                     activeGarantiaTab === 'hipotecaria' ? 'Hipotecaria' : 
                                                     'Seguro de Crédito'))
                              .map((g) => (
                              <tr key={g.id} className="hover:bg-slate-50 transition-colors text-xs">
                                {activeGarantiaTab === 'seguro' ? (
                                  <>
                                    <td className="px-4 py-3 font-medium text-slate-600">{g.compania}</td>
                                    <td className="px-4 py-3 text-slate-600">{g.poliza}</td>
                                  </>
                                ) : (
                                  <>
                                    <td className="px-4 py-3 font-medium text-slate-600">{g.codGarantia}</td>
                                    <td className="px-4 py-3 text-slate-600">{g.tipoBien}</td>
                                  </>
                                )}
                                <td className="px-4 py-3 text-slate-600 truncate max-w-[250px]">{g.propietario}</td>
                                <td className="px-4 py-3 font-bold text-slate-900">${g.valorConstituido.toLocaleString()}</td>
                                <td className="px-4 py-3 text-center">
                                  <button 
                                    onClick={() => handleSelectGarantia(g)}
                                    className={`${activeGarantiaTab === 'seguro' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'} text-white px-3 py-1 rounded-lg font-bold transition-colors`}
                                  >
                                    Seleccionar
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {activeSubTab === 'aval' && (
          <motion.div 
            key="aval"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="bg-[#0F172A] p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">Avales / Fiadores Solidarios</h2>
                    <p className="text-xs text-slate-400">Gestión de Garantes y Capacidad de Fianza</p>
                  </div>
                </div>
                {!showGaranteForm && (
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setShowGaranteForm(true)}
                      className="bg-orange-400 hover:bg-orange-500 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-orange-900/20"
                    >
                      Nuevo
                    </button>
                    <button 
                      onClick={() => setShowGaranteSelector(true)}
                      className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-orange-900/20"
                    >
                      Seleccionar Aval
                    </button>
                  </div>
                )}
              </div>

              <div className="p-6 md:p-8">
                {!showGaranteForm ? (
                  <div className="space-y-4">
                    {garantes.length === 0 ? (
                      <div className="text-center py-12 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                        <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                        <p className="text-slate-500 font-medium">No hay garantes registrados para esta solicitud.</p>
                        <div className="flex justify-center gap-4 mt-4">
                          <button 
                            onClick={() => setShowGaranteForm(true)}
                            className="text-blue-600 font-bold text-sm hover:underline"
                          >
                            Agregar nuevo aval
                          </button>
                          <span className="text-slate-300">|</span>
                          <button 
                            onClick={() => setShowGaranteSelector(true)}
                            className="text-blue-600 font-bold text-sm hover:underline"
                          >
                            Seleccionar existente
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500 border-b border-slate-200">
                              <th className="px-4 py-3 font-bold">T. OTORG.</th>
                              <th className="px-4 py-3 font-bold">NOMBRES/APELLIDOS</th>
                              <th className="px-4 py-3 font-bold">TIPO PERSONA</th>
                              <th className="px-4 py-3 font-bold">DOC.IDENTIDAD</th>
                              <th className="px-4 py-3 font-bold">DIRECCION</th>
                              <th className="px-4 py-3 font-bold">DEPARTAMENTO</th>
                              <th className="px-4 py-3 font-bold">PROVINCIA</th>
                              <th className="px-4 py-3 font-bold">DISTRITO</th>
                              <th className="px-4 py-3 font-bold">MONEDA</th>
                              <th className="px-4 py-3 font-bold">MONTO.FIANZA</th>
                              <th className="px-4 py-3 font-bold text-center">OPCIONES</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {garantes.map((garante) => (
                              <tr key={garante.id} className="hover:bg-slate-50 transition-colors text-xs">
                                <td className="px-4 py-3 text-slate-600">{garante.tipoOtorgamiento}</td>
                                <td className="px-4 py-3 font-bold text-slate-900">{garante.nombresApellidos}</td>
                                <td className="px-4 py-3 text-slate-600">{garante.tipoPersona}</td>
                                <td className="px-4 py-3 text-slate-600">{garante.docIdentidad}</td>
                                <td className="px-4 py-3 text-slate-600 truncate max-w-[150px]">{garante.direccion}</td>
                                <td className="px-4 py-3 text-slate-600">{garante.departamento}</td>
                                <td className="px-4 py-3 text-slate-600">{garante.provincia}</td>
                                <td className="px-4 py-3 text-slate-600">{garante.distrito}</td>
                                <td className="px-4 py-3 text-slate-600">{garante.moneda}</td>
                                <td className="px-4 py-3 font-bold text-slate-900">{garante.montoFianza.toLocaleString()}</td>
                                <td className="px-4 py-3">
                                  <div className="flex justify-center gap-2">
                                    <button onClick={() => handleEditGarante(garante)} className="p-1 text-slate-400 hover:text-blue-600 transition-colors"><Settings className="w-4 h-4" /></button>
                                    <button onClick={() => handleDeleteGarante(garante.id)} className="p-1 text-slate-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DNI / RUC</label>
                        <div className="relative">
                          <input 
                            type="text" 
                            maxLength={11}
                            value={currentGarante.docIdentidad}
                            onChange={(e) => handleDniChange(e.target.value)}
                            placeholder="Ingrese documento"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                          />
                          {isAvalLoading && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                            </div>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400 italic">Consulta automática a RENIEC / SUNAT</p>
                      </div>

                      <div className="md:col-span-2 space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nombres y Apellidos / Razón Social</label>
                        <input 
                          type="text" 
                          value={currentGarante.nombresApellidos}
                          onChange={(e) => setCurrentGarante(prev => ({ ...prev, nombresApellidos: e.target.value }))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tipo Persona</label>
                        <select 
                          value={currentGarante.tipoPersona}
                          onChange={(e) => setCurrentGarante(prev => ({ ...prev, tipoPersona: e.target.value }))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        >
                          <option>Persona Natural</option>
                          <option>Persona Jurídica</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tipo Otorgamiento</label>
                        <select 
                          value={currentGarante.tipoOtorgamiento}
                          onChange={(e) => setCurrentGarante(prev => ({ ...prev, tipoOtorgamiento: e.target.value as any }))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        >
                          <option value="AVAL">AVAL</option>
                          <option value="FIADOR">FIADOR</option>
                          <option value="GARANTE MOBILIARIO">GARANTE MOBILIARIO</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estado Civil</label>
                        <select 
                          value={currentGarante.estadoCivil}
                          onChange={(e) => setCurrentGarante(prev => ({ ...prev, estadoCivil: e.target.value }))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                          disabled={currentGarante.tipoPersona === 'Persona Jurídica'}
                        >
                          <option>Soltero</option>
                          <option>Casado</option>
                          <option>Viudo</option>
                          <option>Divorciado</option>
                        </select>
                      </div>
                      {currentGarante.estadoCivil === 'Casado' && currentGarante.tipoPersona === 'Persona Natural' && (
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DNI Cónyuge</label>
                          <div className="relative">
                            <input 
                              type="text" 
                              maxLength={8}
                              value={currentGarante.conyugeDni}
                              onChange={(e) => handleConyugeDniChange(e.target.value)}
                              placeholder="Consultar RENIEC"
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            />
                          </div>
                        </div>
                      )}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Monto Fianza</label>
                        <input 
                          type="number" 
                          value={currentGarante.montoFianza}
                          onChange={(e) => setCurrentGarante(prev => ({ ...prev, montoFianza: Number(e.target.value) }))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {currentGarante.estadoCivil === 'Casado' && currentGarante.tipoPersona === 'Persona Natural' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-2">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nombre del Cónyuge</label>
                          <input 
                            type="text" 
                            value={currentGarante.conyugeNombre}
                            readOnly
                            className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-600 outline-none"
                          />
                        </div>
                        <div className="flex items-end pb-2">
                          <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-xl border border-blue-100 w-full">
                            <ShieldCheck className="w-5 h-5 text-blue-600" />
                            <p className="text-[10px] text-blue-700 font-medium">Datos del cónyuge validados automáticamente vía RENIEC.</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {currentGarante.tipoPersona === 'Persona Natural' && (
                      <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                          <User className="w-4 h-4 text-blue-600" />
                          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Información Personal</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estado Civil</label>
                            <select 
                              value={currentGarante.estadoCivil}
                              onChange={(e) => setCurrentGarante(prev => ({ ...prev, estadoCivil: e.target.value }))}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            >
                              <option>Soltero</option>
                              <option>Casado</option>
                              <option>Viudo</option>
                              <option>Divorciado</option>
                            </select>
                          </div>

                          {currentGarante.estadoCivil === 'Casado' && (
                            <>
                              <div className="md:col-span-2 space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nombre del Cónyuge</label>
                                <input 
                                  type="text" 
                                  value={currentGarante.conyugeNombre}
                                  onChange={(e) => setCurrentGarante(prev => ({ ...prev, conyugeNombre: e.target.value }))}
                                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                />
                              </div>
                              <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DNI Cónyuge</label>
                                <input 
                                  type="text" 
                                  maxLength={8}
                                  value={currentGarante.conyugeDni}
                                  onChange={(e) => setCurrentGarante(prev => ({ ...prev, conyugeDni: e.target.value }))}
                                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                />
                              </div>
                            </>
                          )}
                        </div>

                        {currentGarante.estadoCivil === 'Casado' && (
                          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-slate-400" />
                                <span className="text-xs font-bold text-slate-700">Separación de Bienes</span>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  className="sr-only peer"
                                  checked={currentGarante.separacionBienes}
                                  onChange={(e) => setCurrentGarante(prev => ({ ...prev, separacionBienes: e.target.checked }))}
                                />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                              </label>
                            </div>
                            
                            {currentGarante.separacionBienes && (
                              <div className="pt-2">
                                <div className="flex items-center gap-4 p-3 bg-white rounded-xl border border-dashed border-slate-300">
                                  <Upload className="w-5 h-5 text-slate-400" />
                                  <div className="flex-1">
                                    <p className="text-[10px] font-bold text-slate-900">Adjuntar Partida de Separación</p>
                                    <p className="text-[9px] text-slate-400">PDF, JPG (Máx 5MB)</p>
                                  </div>
                                  <button className="text-[10px] font-black text-blue-600 uppercase hover:underline">Subir</button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="space-y-6">
                      <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                        <Building2 className="w-4 h-4 text-blue-600" />
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Domicilio Legal / Fiscal</h3>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dirección</label>
                          <input 
                            type="text" 
                            value={currentGarante.direccion}
                            onChange={(e) => setCurrentGarante(prev => ({ ...prev, direccion: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Departamento</label>
                          <input 
                            type="text" 
                            value={currentGarante.departamento}
                            onChange={(e) => setCurrentGarante(prev => ({ ...prev, departamento: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Provincia</label>
                          <input 
                            type="text" 
                            value={currentGarante.provincia}
                            onChange={(e) => setCurrentGarante(prev => ({ ...prev, provincia: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Distrito</label>
                          <input 
                            type="text" 
                            value={currentGarante.distrito}
                            onChange={(e) => setCurrentGarante(prev => ({ ...prev, distrito: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-4 pt-4 border-t border-slate-100">
                      <button 
                        onClick={() => {
                          setShowGaranteForm(false);
                          setEditingGaranteId(null);
                        }}
                        className="px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all"
                      >
                        Cancelar
                      </button>
                      <button 
                        onClick={handleSaveGarante}
                        className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all"
                      >
                        {editingGaranteId ? 'Actualizar Garante' : 'Guardar Garante'}
                      </button>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start gap-4">
                      <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-blue-900">Validación de Aval</h4>
                        <p className="text-xs text-blue-700 leading-relaxed">
                          {currentGarante.isHistorical 
                            ? 'Se han recuperado datos de una Solicitud de Crédito (SC) previa. El domicilio y montos han sido pre-cargados automáticamente.' 
                            : 'Se están validando los datos de identidad vigentes vía RENIEC/SUNAT.'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Aval Selector Modal */}
                <AnimatePresence>
                  {showGaranteSelector && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl overflow-hidden"
                      >
                        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                          <h3 className="text-xl font-bold">Seleccionar Aval / Fiador</h3>
                          <button onClick={() => setShowGaranteSelector(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors"><X className="w-6 h-6" /></button>
                        </div>
                        <div className="p-6">
                          <div className="overflow-x-auto rounded-xl border border-slate-200">
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500 border-b border-slate-200">
                                  <th className="px-4 py-3 font-bold">NOMBRES/APELLIDOS</th>
                                  <th className="px-4 py-3 font-bold">DOC.IDENTIDAD</th>
                                  <th className="px-4 py-3 font-bold">DIRECCION</th>
                                  <th className="px-4 py-3 font-bold">MONTO</th>
                                  <th className="px-4 py-3 font-bold text-center">ACCIÓN</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {historicalAvales.map((aval) => (
                                  <tr key={aval.id} className="hover:bg-slate-50 transition-colors text-xs">
                                    <td className="px-4 py-3 font-bold text-slate-900">{aval.nombresApellidos}</td>
                                    <td className="px-4 py-3 text-slate-600">{aval.docIdentidad}</td>
                                    <td className="px-4 py-3 text-slate-600 truncate max-w-[250px]">{aval.direccion}</td>
                                    <td className="px-4 py-3 font-bold text-slate-900">{aval.moneda} {aval.montoFianza.toLocaleString()}</td>
                                    <td className="px-4 py-3 text-center">
                                      <button 
                                        onClick={() => handleSelectAval(aval)}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg font-bold transition-colors"
                                      >
                                        Seleccionar
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-center pt-4">
        <button 
          onClick={() => setIsUploaded(false)}
          className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-700 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" /> Re-analizar Documentos
        </button>
        <div className="flex gap-4">
          <button 
            onClick={onBack}
            className="px-6 py-4 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all"
          >
            Atrás
          </button>
          <button 
            onClick={() => setShowExecutiveSummaryPreview(true)}
            className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-4 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
          >
            Solicitar Aprobación <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showExecutiveSummaryPreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden"
            >
              <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-black tracking-tight">Previsualización: Resumen Ejecutivo</h3>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Solicitud: {solicitudId}</p>
                </div>
                <button onClick={() => setShowExecutiveSummaryPreview(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Datos del Cliente</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-500">Razón Social:</span>
                          <span className="text-xs font-bold text-slate-900">{client.razonSocial}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-500">RUC:</span>
                          <span className="text-xs font-bold text-slate-900">{client.ruc}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                      <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-4">Propuesta de Crédito</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-xs text-blue-600">Monto:</span>
                          <span className="text-xs font-bold text-blue-900">$ {offer.montoFinanciado.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-blue-600">Plazo:</span>
                          <span className="text-xs font-bold text-blue-900">{offer.plazo} Meses</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                      <h4 className="text-[10px] font-black text-orange-400 uppercase tracking-widest mb-4">Garantías y Avales</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-xs text-orange-600">Garantías:</span>
                          <span className="text-xs font-bold text-orange-900">{garantias.length} Registradas</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-orange-600">Avales:</span>
                          <span className="text-xs font-bold text-orange-900">{garantes.length} Registrados</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Información Complementaria</label>
                      <textarea 
                        value={executiveSummaryComplement}
                        onChange={(e) => setExecutiveSummaryComplement(e.target.value)}
                        placeholder="Agregue información adicional relevante para los aprobadores..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-medium text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 border-t border-slate-200 flex gap-4">
                <button 
                  onClick={() => setShowExecutiveSummaryPreview(false)}
                  className="flex-1 py-4 border-2 border-slate-200 rounded-2xl font-black text-slate-400 uppercase tracking-widest hover:bg-slate-100 transition-all"
                >
                  Seguir Editando
                </button>
                <button 
                  onClick={() => {
                    setShowExecutiveSummaryPreview(false);
                    onNext();
                  }}
                  className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" /> Enviar a Aprobación
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StepFioriQuotation({ 
  quotationId, 
  setQuotationId, 
  canal, 
  setCanal, 
  onComplete 
}: { 
  quotationId: string, 
  setQuotationId: (id: string) => void, 
  canal: string, 
  setCanal: (c: string) => void, 
  onComplete: (data: ClientData, vehicle: Vehicle) => void 
}) {
  const [clientRuc, setClientRuc] = useState('20495687890');
  const [isSearchingClient, setIsSearchingClient] = useState(false);
  const [showClientData, setShowClientData] = useState(true);
  const [isClientInSap, setIsClientInSap] = useState(true);
  const [isConnectingReniec, setIsConnectingReniec] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  // Fiori fields
  const [vendedor, setVendedor] = useState('GROJASI');
  const [orgVentas, setOrgVentas] = useState('DIVE');
  const [sociedad, setSociedad] = useState('DIVE');
  const [formaPago, setFormaPago] = useState('CREDITO');
  const [moneda] = useState('USD');
  const [origen, setOrigen] = useState('');
  const [intencion, setIntencion] = useState('');
  const [fechaFact, setFechaFact] = useState('2026-03-27');
  const [fechaEnt, setFechaEnt] = useState('2026-03-27');
  const [claseDoc, setClaseDoc] = useState('');
  const [oficinaVentas, setOficinaVentas] = useState('');
  const [centro, setCentro] = useState('');
  const [sector, setSector] = useState('');
  const [estadoVehiculo, setEstadoVehiculo] = useState('');

  const handleSearchClient = () => {
    if (clientRuc.length < 8) return;
    setIsSearchingClient(true);
    setTimeout(() => {
      setIsSearchingClient(false);
      // Simulate SAP check
      const existsInSap = clientRuc === '20495687890';
      setIsClientInSap(existsInSap);
      setShowClientData(existsInSap);
      if (!existsInSap) {
        toast.warning('Cliente no encontrado en SAP');
      }
    }, 800);
  };

  const handleConnectReniec = () => {
    setIsConnectingReniec(true);
    setTimeout(() => {
      setIsConnectingReniec(false);
      setIsClientInSap(true);
      setShowClientData(true);
      toast.success('Datos obtenidos de RENIEC/SUNAT y creados en BD local');
    }, 1500);
  };

  const handleSave = () => {
    const newId = Math.floor(100000 + Math.random() * 900000).toString();
    setQuotationId(newId);
    toast.success(`Cotización ${newId} guardada correctamente`);
  };

  return (
    <div className="bg-[#1c222d] text-[#d1d4d9] rounded-lg overflow-hidden border border-[#2d333f] shadow-2xl font-sans">
      {/* SAP Fiori Shell Bar (Dark) */}
      <div className="bg-[#1c222d] border-b border-[#2d333f] px-4 py-2 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="bg-black text-white px-2 py-1 text-[10px] font-black tracking-tighter">
            GRUPO K
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-[#d1d4d9] cursor-pointer hover:bg-white/5 px-2 py-1 rounded">
            Cotización <ChevronDown className="w-3 h-3" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white">RG</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-8 min-h-[calc(100vh-120px)]">
        <div className="flex justify-between items-start">
          <h1 className="text-xl font-medium text-white">Cotización número {quotationId}</h1>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-[#2d333f] border border-[#3d434f] px-3 py-1.5 rounded text-xs">
              <span className="text-[#8e9299]">Seleccione Cotización...</span>
              <Layers className="w-3 h-3 text-[#8e9299]" />
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setShowOptions(!showOptions)}
                className="bg-[#2d333f] border border-[#3d434f] px-4 py-1.5 rounded text-xs font-medium text-white flex items-center gap-2 hover:bg-[#3d434f] transition-all"
              >
                Opciones <ChevronDown className="w-3 h-3" />
              </button>
              
              <AnimatePresence>
                {showOptions && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-64 bg-[#2d333f] border border-[#3d434f] rounded-lg shadow-2xl z-50 overflow-hidden"
                  >
                    {[
                      { label: 'Control de autorización', icon: FileCheck },
                      { label: 'Envío de cotización', icon: Mail },
                      { label: 'Whatsapp', icon: MessageSquare },
                      { label: 'Imprimir cotización', icon: Printer },
                      { label: 'Solicitud de aprobación', icon: ShieldCheck },
                      { label: 'Reserva provisoria', icon: Calendar },
                      { label: 'Ficha de ventas', icon: FileText },
                      { label: 'Venta perdida', icon: DollarSign },
                      { label: 'Solicitud de crédito', icon: CreditCard, primary: true },
                    ].map((opt, i) => (
                      <div 
                        key={i} 
                        onClick={() => {
                          if (opt.primary) onComplete(MOCK_CLIENT, VEHICLES[0]);
                          setShowOptions(false);
                        }}
                        className={`flex items-center justify-between px-4 py-2.5 text-xs cursor-pointer hover:bg-[#3d434f] transition-colors ${opt.primary ? 'bg-blue-600/10 text-blue-400 font-bold border-l-4 border-blue-500' : 'text-[#d1d4d9]'}`}
                      >
                        <div className="flex items-center gap-3">
                          <opt.icon className="w-4 h-4" />
                          {opt.label}
                        </div>
                        {opt.primary && <ChevronRight className="w-3 h-3" />}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-1">
              <button className="p-2 text-[#8e9299] hover:text-white"><ShoppingCart className="w-4 h-4" /></button>
              <button className="bg-[#2d333f] border border-[#3d434f] px-4 py-1.5 rounded text-xs font-medium text-[#8e9299] cursor-not-allowed">Determinar precio</button>
              <button className="p-2 text-[#8e9299] hover:text-white"><Layout className="w-4 h-4" /></button>
              <button className="p-2 text-[#8e9299] hover:text-white"><Copy className="w-4 h-4" /></button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-4">
          {/* Left Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Status Cotización:</label>
              <input type="text" value="NUEVO" readOnly className="flex-1 bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#8e9299] outline-none" />
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Fecha y Usuario Cotización:</label>
              <div className="flex-1 flex gap-2">
                <div className="relative flex-1">
                  <input type="text" value="27/03/2026" readOnly className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] outline-none" />
                  <Calendar className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
                </div>
                <input type="text" value="GROJASI" readOnly className="w-32 bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] outline-none" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Vendedor:*</label>
              <div className="flex-1 relative">
                <input type="text" value={vendedor} onChange={(e) => setVendedor(e.target.value)} placeholder="Vendedor..." className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] focus:border-blue-500 outline-none" />
                <Copy className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Cliente:*</label>
              <div className="flex-1 flex flex-col gap-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input 
                      type="text" 
                      value={clientRuc} 
                      onChange={(e) => {
                        setClientRuc(e.target.value);
                        setIsClientInSap(false);
                        setShowClientData(false);
                      }} 
                      placeholder="RUC / DNI..." 
                      className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] focus:border-blue-500 outline-none" 
                    />
                    <button 
                      onClick={handleSearchClient}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8e9299] hover:text-white"
                    >
                      <Search className="w-3 h-3" />
                    </button>
                  </div>
                  <button className="p-1.5 bg-[#2d333f] border border-[#3d434f] rounded text-[#8e9299] hover:text-white"><User className="w-4 h-4" /></button>
                </div>
                
                {!isClientInSap && clientRuc.length >= 8 && (
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={handleConnectReniec}
                      disabled={isConnectingReniec || isSearchingClient}
                      className="flex items-center justify-center gap-2 bg-orange-600/20 text-orange-400 border border-orange-500/30 px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider hover:bg-orange-600/30 transition-all"
                    >
                      {isConnectingReniec ? (
                        <Activity className="w-3 h-3 animate-spin" />
                      ) : (
                        <Globe className="w-3 h-3" />
                      )}
                      Consultar RENIEC / SUNAT
                    </button>
                    <button 
                      onClick={handleConnectReniec}
                      className="flex items-center justify-center gap-2 bg-blue-600/20 text-blue-400 border border-blue-500/30 px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider hover:bg-blue-600/30 transition-all"
                    >
                      <UserPlus className="w-3 h-3" />
                      Crear Cliente en BD
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Persona de contacto:</label>
              <input type="text" className="flex-1 bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] outline-none" />
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Organización de Ventas:*</label>
              <div className="flex-1 relative">
                <select value={orgVentas} onChange={(e) => setOrgVentas(e.target.value)} className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] appearance-none outline-none">
                  <option value=""></option>
                  <option value="DIVE">DIVEIMPORT</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Canal:*</label>
              <div className="flex-1 relative">
                <select value={canal} onChange={(e) => setCanal(e.target.value)} className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] appearance-none outline-none">
                  <option value=""></option>
                  <option value="BUSES">BUSES</option>
                  <option value="CAMION">CAMIÓN</option>
                  <option value="AUTOS">AUTOS</option>
                  <option value="DIRECTO">DIRECTO</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Sociedad:*</label>
              <div className="flex-1 relative">
                <select value={sociedad} onChange={(e) => setSociedad(e.target.value)} className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] appearance-none outline-none">
                  <option value=""></option>
                  <option value="DIVE">DIVEIMPORT S.A.</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Forma de Pago:</label>
              <div className="flex-1 relative">
                <select value={formaPago} onChange={(e) => setFormaPago(e.target.value)} className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] appearance-none outline-none">
                  <option value=""></option>
                  <option value="CREDITO">CREDITO</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Moneda:</label>
              <div className="flex-1 flex gap-2">
                <input type="text" value="USD" readOnly className="flex-1 bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] outline-none" />
                <ChevronDown className="w-3 h-3 text-[#8e9299] mt-2" />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Origen:</label>
              <input type="text" value={origen} onChange={(e) => setOrigen(e.target.value)} className="flex-1 bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] outline-none" />
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Intención de compra:</label>
              <input type="text" value={intencion} onChange={(e) => setIntencion(e.target.value)} className="flex-1 bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] outline-none" />
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Fecha estimada de facturación:</label>
              <div className="flex-1 relative">
                <input type="text" value="27/03/2026" readOnly className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] outline-none" />
                <Calendar className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Fecha estimada de entrega:</label>
              <div className="flex-1 relative">
                <input type="text" value="27/03/2026" readOnly className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] outline-none" />
                <Calendar className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Clase de documento:*</label>
              <div className="flex-1 relative">
                <select value={claseDoc} onChange={(e) => setClaseDoc(e.target.value)} className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] appearance-none outline-none">
                  <option value=""></option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Oficina de Ventas:*</label>
              <div className="flex-1 relative">
                <select value={oficinaVentas} onChange={(e) => setOficinaVentas(e.target.value)} className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] appearance-none outline-none">
                  <option value=""></option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Centro:*</label>
              <div className="flex-1 relative">
                <select value={centro} onChange={(e) => setCentro(e.target.value)} className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] appearance-none outline-none">
                  <option value=""></option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Días de vencimiento:</label>
              <input type="text" className="flex-1 bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] outline-none" />
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Sector:*</label>
              <div className="flex-1 relative">
                <select value={sector} onChange={(e) => setSector(e.target.value)} className="w-full bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] appearance-none outline-none">
                  <option value=""></option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8e9299]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-40 text-right text-xs font-medium text-[#8e9299]">Estado Vehículo:</label>
              <input type="text" value={estadoVehiculo} onChange={(e) => setEstadoVehiculo(e.target.value)} className="flex-1 bg-[#2d333f] border border-[#3d434f] px-3 py-1 rounded text-xs text-[#d1d4d9] outline-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Fiori Footer Bar */}
      <div className="bg-[#1c222d] border-t border-[#2d333f] px-6 py-3 flex justify-end gap-2">
        <button 
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-1.5 rounded text-xs font-medium transition-all"
        >
          Guardar
        </button>
        <button className="bg-transparent border border-[#3d434f] text-[#d1d4d9] hover:bg-[#2d333f] px-6 py-1.5 rounded text-xs font-medium transition-all">Cancelar</button>
      </div>
    </div>
  );
}

function StepQuotationManagement({ vehicle, quotationId, onNext, onBack }: { vehicle: Vehicle, quotationId: string, onNext: () => void, onBack: () => void }) {
  const [montoCarroceria, setMontoCarroceria] = useState(0);
  const [additionalQuotations, setAdditionalQuotations] = useState<{id: string, amount: number}[]>([]);
  const [showQuotationSelector, setShowQuotationSelector] = useState(false);

  // Mock integrated quotations for the client
  const MOCK_CLIENT_QUOTATIONS = [
    { id: '778899', amount: 45000, model: 'Chasis MB 1721' },
    { id: '665544', amount: 12000, model: 'Carrocería Interurbana' },
    { id: '992233', amount: 8500, model: 'Accesorios Adicionales' },
    { id: '112233', amount: 15000, model: 'Mantenimiento Prepago' },
  ];
  
  const additionalTotal = additionalQuotations.reduce((acc, curr) => acc + curr.amount, 0);
  const total = vehicle.precio + montoCarroceria + additionalTotal;

  const handleSelectQuotation = (q: { id: string, amount: number }) => {
    if (additionalQuotations.some(aq => aq.id === q.id)) {
      toast.error('Esta cotización ya ha sido agregada');
      return;
    }
    setAdditionalQuotations(prev => [...prev, q]);
    setShowQuotationSelector(false);
    toast.success(`Cotización ${q.id} integrada correctamente`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {/* Left Column: Resumen de Unidad */}
      <div className="lg:col-span-1 bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8 space-y-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <FileText className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Resumen de Unidad</h2>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Cotización Principal</p>
            <p className="text-xl font-black text-blue-900 leading-tight">#{quotationId}</p>
          </div>

          {additionalQuotations.length > 0 && (
            <div className="space-y-3">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cotizaciones Integradas</p>
              {additionalQuotations.map((q, idx) => (
                <div key={idx} className="bg-blue-50 rounded-xl p-4 border border-blue-100 space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-blue-400">ID:</span>
                      <span className="text-sm font-black text-blue-900">#{q.id}</span>
                    </div>
                    <button 
                      onClick={() => setAdditionalQuotations(prev => prev.filter((_, i) => i !== idx))}
                      className="text-blue-400 hover:text-red-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Importe</span>
                    <span className="text-sm font-black text-slate-900">$ {q.amount.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button 
            onClick={() => setShowQuotationSelector(true)}
            className="w-full py-3 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest"
          >
            <Layers className="w-4 h-4" /> Integrar Cotización SAP
          </button>

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Modelo</p>
            <p className="text-lg font-black text-slate-900 leading-tight">{vehicle.modelo}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Monto Chasis</p>
              <p className="text-lg font-black text-slate-900">$ {vehicle.precio.toLocaleString()}</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Moneda</p>
              <p className="text-lg font-black text-slate-900">USD</p>
            </div>
          </div>

          {vehicle.tipo !== 'Auto' && (
            <div className="space-y-2">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Monto Carrocería (Opcional)</p>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                <input 
                  type="number" 
                  value={montoCarroceria || ''} 
                  onChange={(e) => setMontoCarroceria(Number(e.target.value))}
                  placeholder="0.00"
                  className="w-full bg-white border-2 border-slate-100 rounded-2xl pl-10 pr-6 py-4 text-lg font-black text-slate-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                />
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-slate-100 flex justify-between items-end">
            <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Monto Total</span>
            <span className="text-3xl font-black text-blue-600">$ {total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Right Column: Análisis de Riesgo */}
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Análisis de Riesgo y Perfil</h2>
            </div>
            <div className="bg-slate-100 px-3 py-1 rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest">
              RUC: 20556677881
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div>
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Participación de Flota</h3>
                <div className="space-y-5">
                  {[
                    { label: 'Mercedes-Benz', value: 60, color: 'bg-blue-600' },
                    { label: 'Volvo', value: 25, color: 'bg-blue-500' },
                    { label: 'Otros', value: 15, color: 'bg-blue-400' },
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                        <span className="text-slate-600">{item.label}</span>
                        <span className="text-blue-600">{item.value}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${item.value}%` }}
                          className={`h-full ${item.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tamaño Flota</p>
                  <p className="text-xl font-black text-slate-900">15 Unidades</p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Antigüedad</p>
                  <p className="text-xl font-black text-slate-900">12 Años</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                
                <div className="relative z-10 space-y-8">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-bold text-slate-400">Puntaje Interno Divemotor</h3>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden mr-4">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '85%' }}
                        className="h-full bg-green-500"
                      />
                    </div>
                    <span className="text-4xl font-black text-white font-mono">845</span>
                  </div>

                  <p className="text-[8px] text-slate-500 italic leading-tight">
                    * Basado en central de riesgos y criterios internos de Divemotor.
                  </p>

                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-400">Deuda con SUNAT</span>
                      <span className="text-xs font-black text-green-400 uppercase tracking-widest">Sin Deuda</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-400">Estado de RUC</span>
                      <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border border-green-500/30">
                        ACTIVO
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={onNext}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-3 group"
              >
                Generar Opciones de Financiamiento
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <button onClick={onBack} className="text-slate-400 font-bold hover:text-slate-600 flex items-center gap-2 text-xs uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4" /> Volver a Cotización
          </button>
        </div>
      </div>

      {/* Quotation Selector Modal */}
      <AnimatePresence>
        {showQuotationSelector && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[2rem] shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Integrar Cotizaciones SAP</h3>
                <button onClick={() => setShowQuotationSelector(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-xs text-slate-500 font-medium">Seleccione las cotizaciones vigentes del cliente para integrarlas al financiamiento actual.</p>
                <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
                  {MOCK_CLIENT_QUOTATIONS.map((q) => (
                    <div 
                      key={q.id}
                      onClick={() => handleSelectQuotation(q)}
                      className="p-4 rounded-2xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50 cursor-pointer transition-all group"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-black text-slate-900 group-hover:text-blue-700">#{q.id}</span>
                        <span className="text-sm font-black text-blue-600">$ {q.amount.toLocaleString()}</span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{q.model}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <button 
                  onClick={() => setShowQuotationSelector(false)}
                  className="w-full py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StepOffers({ vehicle, canal, onSelect, onBack }: { 
  vehicle: Vehicle, 
  canal: string,
  onSelect: (o: CreditOffer) => void, 
  onBack: () => void 
}) {
  const [selectedOfferForSim, setSelectedOfferForSim] = useState<CreditOffer | null>(null);
  const [simPlazo, setSimPlazo] = useState(48);
  const [simCuota, setSimCuota] = useState(0);

  const isAuto = canal === 'AUTOS';
  const isTruckOrBus = canal === 'CAMION' || canal === 'BUSES' || canal === 'CAMIÓN';

  const diveOffers = [
    { id: 'dive-1', entidad: 'Divemotor', cuotaMensual: 3450, montoInicial: 29000, montoFinanciado: 116000, plazo: 48, tea: 12.5, seguro: 185, recomendada: true, logo: 'https://divemotor.com/wp-content/uploads/2021/04/logo-divemotor.png' },
    { id: 'bk-1', entidad: 'BK', cuotaMensual: 3620, montoInicial: 21750, montoFinanciado: 123250, plazo: 48, tea: 13.2, seguro: 190, logo: 'https://bk.com.pe/wp-content/uploads/2021/05/logo-bk.png' },
  ];

  const bankOffers = [
    { id: 'bbva-1', entidad: 'BBVA', cuotaMensual: 3100, montoInicial: 29000, montoFinanciado: 116000, plazo: 60, tea: 14.50 },
    { id: 'bcp-1', entidad: 'BCP', cuotaMensual: 3180, montoInicial: 29000, montoFinanciado: 116000, plazo: 60, tea: 15.00 },
    { id: 'interbank-1', entidad: 'Interbank', cuotaMensual: 2950, montoInicial: 36250, montoFinanciado: 108750, plazo: 60, tea: 14.80 },
  ];

  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
            <Truck className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Opciones de Financiamiento</h2>
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mt-1">Seleccione la mejor oferta</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:block">
            <img 
              src="https://picsum.photos/seed/offers/400/100?grayscale" 
              alt="Promotional Banner" 
              className="h-12 rounded-xl opacity-50 grayscale hover:grayscale-0 transition-all"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Asesor Comercial</p>
              <p className="text-xs font-bold text-slate-700">Sede La Victoria</p>
            </div>
            <img src="https://picsum.photos/seed/avatar/100/100" className="w-10 h-10 rounded-full border-2 border-white shadow-md" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>

      {!isAuto && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {diveOffers.map(offer => (
            <motion.div 
              key={offer.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl relative overflow-hidden group cursor-pointer"
              onClick={() => setSelectedOfferForSim(offer as any)}
            >
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 p-2">
                    <img src={offer.logo} alt={offer.entidad} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">OFERTA DIRECTA</p>
                    <p className="text-lg font-black text-slate-900">{offer.entidad}</p>
                  </div>
                </div>
                {offer.recomendada && (
                  <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Recomendada</span>
                )}
              </div>

              <div className="flex justify-between items-start mb-8">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">PLAZO</p>
                  <p className="text-xl font-black text-slate-900">{offer.plazo} Meses</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">INICIAL (20%)</p>
                  <p className="text-xl font-black text-slate-900">$ {offer.montoInicial.toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-blue-50/50 rounded-3xl p-6 mb-8 flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">CUOTA ESTIMADA</p>
                  <p className="text-3xl font-black text-blue-900">$ {offer.cuotaMensual.toLocaleString()}.00</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">SEGURO</p>
                  <p className="text-sm font-bold text-blue-600">$ {offer.seguro}/mes</p>
                </div>
              </div>

              <button className="w-full bg-blue-600 group-hover:bg-blue-700 text-white py-4 rounded-2xl font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-100">
                Seleccionar Opción
              </button>
            </motion.div>
          ))}
        </div>
      )}

      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <Building2 className="w-5 h-5 text-slate-400" />
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">OTRAS ENTIDADES BANCARIAS</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bankOffers.map(offer => (
            <motion.div 
              key={offer.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-lg group cursor-pointer"
              onClick={() => {
                if (isAuto) {
                  toast.info(`Notificando al área de ${offer.entidad} para evaluación del cliente.`);
                }
                setSelectedOfferForSim(offer as any);
              }}
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100">
                    <img src={`https://logo.clearbit.com/${offer.entidad.toLowerCase()}.com.pe`} className="w-6 h-6 grayscale group-hover:grayscale-0 transition-all" onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/40')} referrerPolicy="no-referrer" />
                  </div>
                  <span className="font-black text-slate-900">{offer.entidad}</span>
                </div>
                <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest border border-blue-100">
                  TEA {offer.tea.toFixed(2)}%
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">PLAZO</p>
                  <p className="text-sm font-bold text-slate-900">{offer.plazo} Meses</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">INICIAL (20%)</p>
                  <p className="text-sm font-bold text-slate-900">$ {offer.montoInicial.toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 mb-6">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">CUOTA ESTIMADA</p>
                <p className="text-xl font-black text-blue-900">$ {offer.cuotaMensual.toLocaleString()}.00</p>
              </div>

              <button className="w-full bg-blue-600 group-hover:bg-blue-700 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all">
                Seleccionar Opción
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="flex justify-center pt-8">
        <button onClick={onBack} className="text-slate-400 font-bold hover:text-slate-600 flex items-center gap-2 text-[10px] uppercase tracking-widest">
          <ChevronLeft className="w-4 h-4" /> Volver a Gestión
        </button>
      </div>

      <AnimatePresence>
        {selectedOfferForSim && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden"
            >
              <div className="bg-blue-600 p-8 text-white flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-black tracking-tight">Simulador de Crédito</h3>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mt-1">Entidad: {selectedOfferForSim.entidad}</p>
                </div>
                <button onClick={() => setSelectedOfferForSim(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-8 space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Monto a Financiar</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                      <input 
                        type="text" 
                        value={selectedOfferForSim.montoFinanciado.toLocaleString()} 
                        readOnly
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-8 pr-4 py-3 text-lg font-black text-slate-900 outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tasa Efectiva Anual (TEA)</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={`${selectedOfferForSim.tea}%`} 
                        readOnly
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-lg font-black text-slate-900 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Plazo del Crédito</label>
                    <span className="text-xl font-black text-blue-600 font-mono">{simPlazo} Meses</span>
                  </div>
                  <input 
                    type="range" 
                    min="12" 
                    max="72" 
                    step="12"
                    value={simPlazo}
                    onChange={(e) => setSimPlazo(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>12 Meses</span>
                    <span>36 Meses</span>
                    <span>72 Meses</span>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100 flex flex-col items-center text-center space-y-2">
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Cuota Mensual Estimada</p>
                  <p className="text-5xl font-black text-blue-900 font-mono">
                    $ {Math.round((selectedOfferForSim.montoFinanciado * (1 + (selectedOfferForSim.tea/100))) / simPlazo).toLocaleString()}
                  </p>
                  <p className="text-[10px] text-blue-400 font-medium italic">* Incluye seguro de desgravamen y gastos administrativos.</p>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setSelectedOfferForSim(null)}
                    className="flex-1 py-4 border-2 border-slate-100 rounded-2xl font-black text-slate-400 uppercase tracking-widest hover:bg-slate-50 transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={() => {
                      const finalOffer = {
                        ...selectedOfferForSim,
                        plazo: simPlazo,
                        cuotaMensual: Math.round((selectedOfferForSim.montoFinanciado * (1 + (selectedOfferForSim.tea/100))) / simPlazo)
                      };
                      onSelect(finalOffer);
                    }}
                    className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all"
                  >
                    Confirmar Oferta
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StepApplicationSummary({ client, vehicle, offer, onNext, onBack }: { 
  client: ClientData, 
  vehicle: Vehicle, 
  offer: CreditOffer, 
  onNext: () => void, 
  onBack: () => void 
}) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="bg-blue-900 p-6 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold">Resumen de Solicitud</h2>
              <p className="text-blue-200 text-xs mt-1">Estructura financiera aprobada por el cliente.</p>
            </div>
            <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-xl border border-white/20">
              <span className="text-[10px] font-bold uppercase tracking-widest block opacity-70">Estado</span>
              <span className="text-sm font-bold">Aprobación Comercial</span>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Client Info */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">Cliente</h3>
              <div>
                <p className="text-sm font-bold text-slate-900">{client.razonSocial}</p>
                <p className="text-xs text-slate-500 mt-1">RUC: {client.ruc}</p>
                <p className="text-xs text-slate-500 mt-1">{client.email}</p>
              </div>
            </div>

            {/* Vehicle Info */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">Unidad</h3>
              <div>
                <p className="text-sm font-bold text-slate-900">{vehicle.modelo}</p>
                <p className="text-xs text-slate-500 mt-1">{vehicle.subtipo}</p>
                <p className="text-xs font-bold text-blue-700 mt-1">USD {vehicle.precio.toLocaleString()}</p>
              </div>
            </div>

            {/* Financial Info */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">Financiamiento</h3>
              <div>
                <p className="text-sm font-bold text-slate-900">Oferta {offer.entidad}</p>
                <p className="text-xs text-slate-500 mt-1">{offer.plazo} Meses @ {offer.tea}% TEA</p>
                <p className="text-xs font-bold text-green-600 mt-1">Cuota: USD {offer.cuotaMensual.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-4 h-4 text-blue-600" />
              </div>
              <h4 className="font-bold text-slate-900">Estructura de Pagos</h4>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Monto Total</span>
                <span className="text-sm font-bold text-slate-900">USD {vehicle.precio.toLocaleString()}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Cuota Inicial</span>
                <span className="text-sm font-bold text-slate-900">USD {offer.montoInicial.toLocaleString()}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Monto Financ.</span>
                <span className="text-sm font-bold text-slate-900">USD {offer.montoFinanciado.toLocaleString()}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Total Abono</span>
                <span className="text-sm font-bold text-slate-900">USD {(offer.cuotaMensual * offer.plazo).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-700 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" /> Atrás
        </button>
        <button 
          onClick={onNext}
          className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-4 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
        >
          Aceptar y Cargar Documentos <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function StepDocumentUpload({ onComplete, onBack }: { onComplete: () => void, onBack: () => void }) {
  const [docs, setDocs] = useState([
    { id: 1, name: 'Declaraciones Juradas (DD.JJ.) completas – últimos 2 años', status: 'Cargado', type: 'PDF', date: '30/03/2026', auto: true },
    { id: 2, name: 'Reporte Tributario Sunat', status: 'Validado', type: 'PDF', date: '30/03/2026', auto: true },
    { id: 3, name: 'Estados Financieros (2 últimos años + Corte)', status: 'Pendiente', type: '-', date: '-', auto: false, description: 'EE.FF. al 31/Dic y Corte (antigüedad < 3 meses). Firmados por Contador/Gerente.' },
    { id: 4, name: 'Contratos / Adjudicaciones (Proyección de ingresos)', status: 'Pendiente', type: '-', date: '-', auto: false, optional: true },
    { id: 5, name: 'Cronogramas de Financiamiento Vigentes', status: 'Pendiente', type: '-', date: '-', auto: false, description: 'Leasing, medianos plazos u otras operaciones.', optional: true },
    { id: 6, name: 'Informe Comercial completo y firmado', status: 'Pendiente', type: '-', date: '-', auto: false },
    { id: 7, name: 'Flujo de Caja de la Empresa', status: 'Pendiente', type: '-', date: '-', auto: false, optional: true },
    { id: 8, name: 'Declaración Confidencial de Patrimonio firmada', status: 'Pendiente', type: '-', date: '-', auto: false },
    { id: 9, name: 'Documento de empresas relacionadas', status: 'Pendiente', type: '-', date: '-', auto: false, relatedCompanies: 0, optional: true },
    { id: 10, name: 'Copia Literal (SUNARP)', status: 'Pendiente', type: '-', date: '-', auto: false, integration: 'SUNARP' },
  ]);

  const [isValidating, setIsValidating] = useState(false);
  const [isIntegrating, setIsIntegrating] = useState<number | null>(null);

  const handleIntegrateCopiaLiteral = (id: number) => {
    setIsIntegrating(id);
    setTimeout(() => {
      setDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'Validado', type: 'PDF', date: new Date().toLocaleDateString() } : d));
      setIsIntegrating(null);
      toast.success("Copia Literal obtenida automáticamente de SUNARP");
      toast.info("Notificación enviada al área Legal para revisión de Copia Literal", {
        icon: <Mail className="w-4 h-4" />
      });
    }, 2500);
  };

  const handleValidate = () => {
    setIsValidating(true);
    setTimeout(() => {
      setIsValidating(false);
      setDocs(prev => prev.map(d => d.id === 3 ? { ...d, status: 'Validado', type: 'PDF', date: '30/03/2026' } : d));
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center overflow-hidden">
                <img src="https://picsum.photos/seed/docs/200/200" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Carga Documental y Validación</h2>
                <p className="text-slate-500 mt-1">Sube los documentos requeridos para la aprobación final.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-xl border border-purple-100">
              <Calculator className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-tight">Validación con IA en Línea</span>
            </div>
          </div>

          <div className="space-y-4">
            {docs.map(doc => (
              <div key={doc.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    doc.status === 'Validado' ? 'bg-green-100 text-green-600' : 
                    doc.status === 'Observado' ? 'bg-red-100 text-red-600' : 
                    doc.status === 'Cargado' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{doc.name}</h4>
                      {doc.auto && <span className="text-[8px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded uppercase font-black">Auto-Carga</span>}
                      {doc.optional && <span className="text-[8px] bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded uppercase font-black">Opcional</span>}
                    </div>
                    {doc.id === 9 && (
                      <div className="mt-2 flex items-center gap-3">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Cantidad de empresas:</span>
                        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-1">
                          <button 
                            onClick={() => setDocs(prev => prev.map(d => d.id === 9 ? { ...d, relatedCompanies: Math.max(0, (d.relatedCompanies || 0) - 1) } : d))}
                            className="w-6 h-6 flex items-center justify-center hover:bg-slate-100 rounded text-slate-600"
                          >
                            <TrendingDown className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center">{(doc as any).relatedCompanies || 0}</span>
                          <button 
                            onClick={() => setDocs(prev => prev.map(d => d.id === 9 ? { ...d, relatedCompanies: ((d.relatedCompanies || 0) + 1) } : d))}
                            className="w-6 h-6 flex items-center justify-center hover:bg-slate-100 rounded text-slate-600"
                          >
                            <TrendingUp className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    )}
                    {doc.description && <p className="text-[10px] text-slate-500 mt-0.5">{doc.description}</p>}
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">
                      {doc.type} • {doc.date} • Repositorio Histórico
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between md:justify-end gap-4">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                    doc.status === 'Validado' ? 'bg-green-100 text-green-700' : 
                    doc.status === 'Observado' ? 'bg-red-100 text-red-700' : 
                    doc.status === 'Cargado' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {doc.status}
                  </span>
                  
                  {doc.status === 'Pendiente' || doc.status === 'Observado' ? (
                    <div className="flex items-center gap-2">
                      {doc.integration === 'SUNARP' && (
                        <button 
                          onClick={() => handleIntegrateCopiaLiteral(doc.id)}
                          disabled={isIntegrating === doc.id}
                          className="flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 transition-all disabled:opacity-50"
                        >
                          {isIntegrating === doc.id ? (
                            <Activity className="w-3 h-3 animate-pulse" />
                          ) : (
                            <Globe className="w-3 h-3" />
                          )}
                          {isIntegrating === doc.id ? 'Obteniendo...' : 'Obtener Copia Literal'}
                        </button>
                      )}
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Upload className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <p className="text-xs text-blue-700 leading-relaxed">
              Los <strong>Estados Financieros</strong> y el <strong>Reporte Tributario</strong> son insumos críticos para el análisis de riesgo posterior. 
              La IA validará la consistencia de las cifras declaradas frente a los estados financieros de corte.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-700 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" /> Atrás
        </button>
        <div className="flex gap-4">
          <button 
            onClick={handleValidate}
            disabled={isValidating}
            className="bg-white border-2 border-blue-700 text-blue-700 px-6 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all flex items-center gap-2"
          >
            {isValidating ? 'Validando...' : 'Validar con IA'}
          </button>
          <button 
            onClick={onComplete}
            className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-4 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
          >
            Iniciar Evaluación <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function StepApproval({ 
  solicitudId, 
  creditType, 
  client, 
  vehicle, 
  offer, 
  garantias, 
  garantes, 
  executiveSummaryComplement,
  onNext, 
  onBack 
}: { 
  solicitudId: string, 
  creditType: string | null,
  client: ClientData,
  vehicle: Vehicle,
  offer: CreditOffer,
  garantias: Garantia[],
  garantes: Garante[],
  executiveSummaryComplement: string,
  onNext: () => void, 
  onBack: () => void 
}) {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [showExecutiveSummary, setShowExecutiveSummary] = useState(false);
  const [showApprovalConfirm, setShowApprovalConfirm] = useState(false);
  const [approvalLevels, setApprovalLevels] = useState([
    { id: 1, level: 'Jefe de Financiamiento', name: 'Cesar Sanchez', status: 'Pendiente', date: '-', canApprove: true },
    { id: 2, level: 'Sub Gerente de Financimiento', name: 'Tito Principe', status: 'Pendiente', date: '-', canApprove: false },
    { id: 3, level: 'Gerente de Administracion y Finanzas', name: 'Mauricio Vega', status: 'Pendiente', date: '-', canApprove: false }
  ]);

  const handleApproveLevel = (id: number) => {
    const updatedLevels = approvalLevels.map(level => {
      if (level.id === id) {
        return { ...level, status: 'Aprobado', date: new Date().toLocaleString('es-PE', { hour: '2-digit', minute: '2-digit', hour12: true }), canApprove: false };
      }
      // Enable next level if current is approved
      if (level.id === id + 1) {
        return { ...level, canApprove: true };
      }
      return level;
    });
    
    setApprovalLevels(updatedLevels);

    // If the last level (GAF) is approved, auto-progress after a short delay
    if (id === 3) {
      toast.success('Aprobación final concedida. Redirigiendo a Formalización...');
      setTimeout(() => {
        onNext();
      }, 2000);
    }
  };

  const handleSendApproval = () => {
    setShowApprovalConfirm(true);
  };

  const confirmSendApproval = () => {
    setShowApprovalConfirm(false);
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
    }, 2000);
  };

  const allApproved = approvalLevels.every(l => l.status === 'Aprobado' || l.status === 'Evaluado');

  return (
    <div className="space-y-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Solicitud de Aprobación</h2>
        <p className="text-slate-500 mt-2">La evaluación ha sido completada. Por favor, revise el resumen ejecutivo y gestione las aprobaciones.</p>
      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 p-8 text-white">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-6 h-6 text-blue-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">Resumen de Evaluación</span>
              </div>
              <h3 className="text-2xl font-black">Solicitud {solicitudId}</h3>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button 
                onClick={() => setShowExecutiveSummary(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg shadow-blue-900/50"
              >
                <FileText className="w-4 h-4" /> Ver Resumen Ejecutivo
              </button>
              <div className="text-right">
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Puntaje de Riesgo</div>
                <div className="text-3xl font-black text-green-400">842 / 1000</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Capacidad de Pago</div>
              <div className="text-lg font-black text-slate-900">1.45x Ratio</div>
              <div className="text-[10px] font-bold text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> Óptimo
              </div>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Garantías</div>
              <div className="text-lg font-black text-slate-900">120% Cobertura</div>
              <div className="text-[10px] font-bold text-green-600 mt-1 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Sólido
              </div>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Historial Crediticio</div>
              <div className="text-lg font-black text-slate-900">Sin Morosidad</div>
              <div className="text-[10px] font-bold text-green-600 mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Limpio
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <Users className="w-4 h-4" /> Niveles de Aprobación Requeridos
            </h4>
            <div className="space-y-3">
              {approvalLevels.map((step, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step.status === 'Evaluado' || step.status === 'Aprobado' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                      {step.status === 'Evaluado' || step.status === 'Aprobado' ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                    </div>
                    <div>
                      <div className="text-xs font-black text-slate-900">{step.level}</div>
                      <div className="text-[10px] font-bold text-slate-400">{step.name}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className={`text-[10px] font-black uppercase tracking-widest ${step.status === 'Evaluado' || step.status === 'Aprobado' ? 'text-green-600' : 'text-slate-400'}`}>{step.status}</div>
                      <div className="text-[9px] font-bold text-slate-300">{step.date}</div>
                    </div>
                    {step.canApprove && step.status === 'Pendiente' && (
                      <button 
                        onClick={() => handleApproveLevel(step.id)}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all"
                      >
                        Aprobar
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {isSent ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center space-y-3"
            >
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <Send className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-black text-green-900">Solicitud Enviada</h4>
              <p className="text-sm text-green-700">La solicitud ha sido enviada a los niveles superiores para su aprobación final. Se le notificará por correo electrónico.</p>
            </motion.div>
          ) : (
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                <Info className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-blue-900">Nota de Envío</h4>
                <p className="text-xs text-blue-700 leading-relaxed">
                  Al solicitar la aprobación, se generará un informe marginal consolidado con toda la información de garantías y avales adjunta.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center pt-4">
        <button 
          onClick={onBack}
          className="px-6 py-4 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all"
        >
          Atrás
        </button>
        <div className="flex gap-4">
          {!isSent ? (
            <button 
              onClick={handleSendApproval}
              disabled={isSending || !allApproved}
              className={`
                px-10 py-4 rounded-xl font-bold shadow-lg transition-all flex items-center gap-2
                ${allApproved ? 'bg-blue-700 hover:bg-blue-800 text-white shadow-blue-200' : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'}
              `}
            >
              {isSending ? (
                <>
                  <Activity className="w-5 h-5 animate-spin" /> Enviando...
                </>
              ) : (
                <>
                  Enviar a Aprobación <Send className="w-5 h-5" />
                </>
              )}
            </button>
          ) : (
            <button 
              onClick={onNext}
              className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-xl font-bold shadow-lg shadow-green-200 transition-all flex items-center gap-2"
            >
              Continuar <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Approval Confirmation Modal */}
      <AnimatePresence>
        {showApprovalConfirm && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="p-8 space-y-6">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                  <Truck className="w-8 h-8" />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-black text-slate-900">Confirmar Solicitud</h3>
                  <p className="text-slate-500 text-sm">Se enviará la unidad para aprobación final con los siguientes detalles:</p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Chasis</span>
                    <span className="text-sm font-black text-slate-900">WDB9634031L123456</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Asignación</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-[9px] font-black uppercase">Pre-Asignado</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Estatus Físico</span>
                    <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-[9px] font-black uppercase">En Tránsito</span>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={() => setShowApprovalConfirm(false)}
                    className="flex-1 px-6 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] text-slate-500 hover:bg-slate-100 transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={confirmSendApproval}
                    className="flex-1 px-6 py-4 bg-blue-700 text-white rounded-xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-blue-200 hover:bg-blue-800 transition-all"
                  >
                    Confirmar Envío
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Executive Summary Modal */}
      <AnimatePresence>
        {showExecutiveSummary && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col"
            >
              <div className="bg-slate-900 p-8 text-white flex justify-between items-center shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black">Resumen Ejecutivo de Crédito</h3>
                    <p className="text-blue-400 text-xs font-bold uppercase tracking-widest">Solicitud: {solicitudId} • Tipo: {creditType || 'No especificado'} • Fecha: 30/03/2026</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowExecutiveSummary(false)} 
                  className="bg-white/10 hover:bg-white/20 p-3 rounded-2xl transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-8 overflow-y-auto space-y-10">
                {/* Section 1: Client & Vehicle */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-2">Información del Cliente</h4>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Razón Social</p>
                        <p className="text-sm font-black text-slate-900">{client.razonSocial}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">RUC</p>
                        <p className="text-sm font-black text-slate-900">{client.ruc}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Tipo de Crédito</p>
                        <p className="text-sm font-black text-blue-600">{creditType || 'MUTUO'}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Monto Solicitado</p>
                        <p className="text-sm font-black text-slate-900">USD {offer.montoFinanciado.toLocaleString()}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Actividad Económica</p>
                        <p className="text-sm font-black text-slate-900">{client.actividadEconomica || 'Transporte de carga por carretera a nivel nacional'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-2">Unidad a Financiar</h4>
                    <div className="flex items-center gap-6">
                      <div className="w-24 h-24 bg-slate-50 rounded-2xl border border-slate-100 p-2 flex-shrink-0">
                        <img src={vehicle.imagen} alt="Truck" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-lg font-black text-slate-900">{vehicle.modelo}</p>
                        <div className="flex gap-2">
                          <span className="bg-blue-50 text-blue-700 text-[9px] font-black px-2 py-1 rounded-full uppercase">Nuevo</span>
                          <span className="bg-slate-50 text-slate-600 text-[9px] font-black px-2 py-1 rounded-full uppercase">Año 2026</span>
                        </div>
                        <p className="text-xl font-black text-blue-700">USD {vehicle.precio.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Financial Analysis */}
                <div className="space-y-6">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-2">Análisis Financiero & Riesgo</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Ratio Endeudamiento</p>
                      <p className="text-2xl font-black text-slate-900">0.65</p>
                      <p className="text-[9px] font-bold text-green-600 mt-1 uppercase">Saludable</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">EBITDA Anual</p>
                      <p className="text-2xl font-black text-slate-900">USD 450K</p>
                      <p className="text-[9px] font-bold text-green-600 mt-1 uppercase">+15% vs 2025</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Cobertura Garantía</p>
                      <p className="text-2xl font-black text-slate-900">1.2x</p>
                      <p className="text-[9px] font-bold text-blue-600 mt-1 uppercase">Mobiliaria + Hipot.</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Score Sentinel</p>
                      <p className="text-2xl font-black text-slate-900">A1</p>
                      <p className="text-[9px] font-bold text-green-600 mt-1 uppercase">Riesgo Mínimo</p>
                    </div>
                  </div>
                </div>

                {/* Section 3: Conclusion */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-black text-blue-900">Dictamen del Analista</h4>
                    </div>
                    <p className="text-sm text-blue-800 leading-relaxed font-medium italic">
                      "El cliente presenta una sólida estructura financiera con flujos de caja proyectados que cubren holgadamente el servicio de deuda. La garantía hipotecaria adicional mitiga cualquier riesgo residual de mercado. Se recomienda la aprobación del crédito bajo las condiciones de la Oferta Dive (48 meses, 10% inicial)."
                    </p>
                    <div className="flex justify-end">
                      <div className="text-right">
                        <p className="text-xs font-black text-blue-900">Ricardo Mendoza</p>
                        <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Analista Senior de Riesgos</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                        <Info className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-black text-slate-900">Información Complementaria</h4>
                    </div>
                    <div className="text-sm text-slate-600 leading-relaxed italic bg-white p-4 rounded-2xl border border-slate-100">
                      {executiveSummaryComplement || 'No se agregó información complementaria por parte del ejecutivo.'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 border-t border-slate-200 flex justify-end gap-4 shrink-0">
                <button 
                  onClick={() => setShowExecutiveSummary(false)}
                  className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20"
                >
                  Cerrar Resumen
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <ToastContainer position="bottom-right" theme="dark" aria-label="Notificaciones" />
    </div>
  );
}

function StepFormalization({ solicitudId, client, vehicle, offer, garantias, garantes, creditType, onNext, onBack }: { 
  solicitudId: string, 
  client: ClientData,
  vehicle: Vehicle,
  offer: CreditOffer,
  garantias: Garantia[],
  garantes: Garante[],
  creditType: string | null,
  onNext: () => void, 
  onBack: () => void 
}) {
  const [activeTab, setActiveTab] = useState<'facturacion' | 'gps_seguro' | 'legal' | 'anexos' | 'contratos'>('facturacion');
  
  // Billing States
  const [billingStatus, setBillingStatus] = useState({
    unidad: 'PENDIENTE',
    gastos: 'PENDIENTE',
    gps: 'PENDIENTE'
  });
  const [scheduledDeliveryDate, setScheduledDeliveryDate] = useState('2026-04-15');

  // GPS & Insurance States
  const [gpsLocation, setGpsLocation] = useState<{lat: number, lng: number} | null>(null);
  const [gpsStatus, setGpsStatus] = useState<'INACTIVO' | 'SOLICITADO' | 'ACTIVO'>('INACTIVO');
  const [insuranceStatus, setInsuranceStatus] = useState<'INACTIVO' | 'SOLICITADO' | 'ACTIVO'>('INACTIVO');

  // Legal Documentation States
  const [legalDocs, setLegalDocs] = useState({
    // Section 1: General
    copia_literal: { status: 'PENDIENTE', source: 'EXTERNA', label: 'Copia literal (actualizada < 7 días)', syncDate: '-' },
    dni_representante: { status: 'PENDIENTE', source: 'ADJUNTA', label: 'Copia de DNI (Representante legal y/o fiadores)', syncDate: '-' },
    separacion_patrimonios: { status: 'PENDIENTE', source: 'ADJUNTA', label: 'Separación de patrimonios (si aplica)', syncDate: '-' },
    factura_venta: { status: 'PENDIENTE', source: 'FIORI', label: 'Factura y/o Boletas de venta', syncDate: '-' },
    
    // Section 2: Seminuevas / Garantía Adicional
    sunarp_vehicular: { status: 'PENDIENTE', source: 'EXTERNA', label: 'Certificado Registral Vehicular SUNARP', syncDate: '-' },
    sat_papeletas: { status: 'PENDIENTE', source: 'EXTERNA', label: 'Reporte de papeletas SAT', syncDate: '-' },
    pnp_captura: { status: 'PENDIENTE', source: 'EXTERNA', label: 'Orden de captura PNP', syncDate: '-' },
    sigm_ruc: { status: 'PENDIENTE', source: 'EXTERNA', label: 'Búsqueda SIGM por RUC', syncDate: '-' },
    sigm_placa: { status: 'PENDIENTE', source: 'EXTERNA', label: 'Búsqueda SIGM por placa', syncDate: '-' },
    registro_inmobiliario_negativo: { status: 'PENDIENTE', source: 'EXTERNA', label: 'Certificado Negativo del Registro Inmobiliario de Contratos', syncDate: '-' },
    factura_compra_dam: { status: 'PENDIENTE', source: 'ADJUNTA', label: 'Copia de la factura de compra de la unidad o DAM', syncDate: '-' },
    dj_propiedad: { status: 'PENDIENTE', source: 'ADJUNTA', label: 'Declaración Jurada de Propiedad', syncDate: '-' },

    // Section 3: Hipotecaria
    copia_literal_inmueble: { status: 'PENDIENTE', source: 'EXTERNA', label: 'Copia literal del Inmueble', syncDate: '-' },
    cri_inmobiliario: { status: 'PENDIENTE', source: 'EXTERNA', label: 'Certificado Registral Inmobiliario', syncDate: '-' },
    tasacion_inmueble: { status: 'PENDIENTE', source: 'ADJUNTA', label: 'Tasación del inmueble', syncDate: '-' },
    autovaluo_pu_hr: { status: 'PENDIENTE', source: 'ADJUNTA', label: 'Autovaluo PU-HR', syncDate: '-' },
  });

  // Annex Generation States
  const [annexesGenerated, setAnnexesGenerated] = useState(false);
  const [activeAnnex, setActiveAnnex] = useState<string | null>(null);
  const [showAnnexModal, setShowAnnexModal] = useState(false);
  const [annexesStatus, setAnnexesStatus] = useState({
    hoja_financiera: 'PENDIENTE',
    anexos_financieros: 'PENDIENTE',
    anexos_acta_gm: 'PENDIENTE',
    autorizacion_pre_inscripcion: 'PENDIENTE'
  });
  const [annexesContent, setAnnexesContent] = useState({
    hoja_financiera: `Créditos y Gestión Bancaria SUR\nInformación para la Elaboración de Contratos RECONOCIMIENTO DE DEUDA\nVehículos USADO\n12278 / 2026\n\nVendedor: DIVEIMPORT S.A.\nDeudor: Persona Jurídica\nNombre: ${client.razonSocial}\n\nAval y Fianza 1: Persona Natural\nNombres y Apellidos: ${client.representanteLegal}\nEstado Civil: SOLTERO\n\nInformación del Financiamiento\nDetalle de Unidades: 01 CAMION USADO, marca ${vehicle.marca} modelo ${vehicle.modelo}, del año 2024, Placa N° ${vehicle.placa || 'BZG794'}\n\nTIEA sin IGV (sin interés): 18.00%\nPrima de seguros de Todas las Garantías: PRIMA DE SEGURO CONTRATADA CON DIVEMOTOR\nPrima de Seguro por Desgravamen: NO\n\nGarantía(s) Mobiliaria(s) Prioritarias de Adquisición - Mismas Unidades\nConstitución de Garantía Mobiliaria (bien propio): SI\nOtorgante: Deudor\nN° de Placa: ${vehicle.placa || 'BZG794'}\n\nCiudad: AREQUIPA\nFecha de contrato: 26/03/2026\nResponsable: ERICK CHAMORRO ALFARO\nNotaria Tratante: LADRON DE GUEVARA\nObservación: 1.- Representantes Dive: Julio Valdivia y Cecilia Guerrero`,
    anexos_financieros: `ANEXO 1\n1.- PARTES DEL CONTRATO:\na) Acreedor: DIVEIMPORT S.A., con RUC Nº 20502797230, email: garantiamobiliariadi@divemotor.com.pe, con domicilio en Av. Nicolás Arriola N° 500, Urb. Santa Catalina, Distrito de La Victoria, Provincia de Lima, Departamento de Lima, representada por sus Apoderados, el señor Julio Manuel Valdivia Abril, identificado con DNI N° 43047952 y, la señorita Falont Cecilia Guerrero Espinoza, identificada con DNI N° 45122263.\nb) Deudor: ${client.razonSocial}, con RUC Nº ${client.ruc}, email: ${client.email}, con domicilio legal en ${client.direccionFiscal}, debidamente representado por su representante legal, el señor ${client.representanteLegal}.\nc) Fiador(es) Solidario(s): El señor ${client.representanteLegal}, identificado con DNI N° 47072898, email: ${client.email}, de estado civil soltero.\nd) Depositario(s): El señor ${client.representanteLegal}, identificado con DNI N° 47072898, email: ${client.email}.\n\n2.- CONDICIONES FINANCIERAS DEL RECONOCIMIENTO DE DEUDA:\nA.- DETALLE DE FACTURAS:\nN° Factura: F301-0000731 | Fecha Factura: 27/02/2026 | Moneda: DOL | Importe: 165,000.00\nTOTAL: 165,000.00\n\nDETALLE DE PAGO INICIAL:\nLOS DEUDORES han pagado a la fecha la suma de US$ 82,500.00 (Ochenta y dos mil quinientos y 00/100 Dólares Norteamericanos) de la siguiente forma:\n1. Transferencia a cuenta, de fecha 11/03/2026, Banco BCP, operación N° 0387694, por la suma de US$ 79,500.00.\n2. Transferencia a cuenta, de fecha 24/02/2026, Banco INTERBANK, operación N° 010-0241991, por la suma de US$ 3,000.00.\n\nSALDO DE FACTURA(S):\nEl saldo de factura asciende a la suma de US$ 82,500.00 (Ochenta y dos mil quinientos y 00/100 Dólares Norteamericanos) incluido IGV.`,
    anexos_acta_gm: `ANEXO 2\nDETALLE DE GARANTIA(S) MOBILIARIA(S) PRE INSCRITA(S) OTORGADA(S)\n1.- GARANTIA MOBILIARIA PRIORITARIA DE ADQUISICION CONSTITUIDA\nOTORGANTE: ${client.razonSocial}\nMARCA: ${vehicle.marca}\nMODELO: ${vehicle.modelo}\nTIPO: CAMION, USADO\nNRO. MOTOR: 471922C0890763\nVIN: W1FKHLAD4R0729608\nNRO. PLACA: ${vehicle.placa || 'BZG794'}\n\nINSCRITA EN LA PARTIDA N° 55195285 DEL REGISTRO PROPIEDAD VEHICULAR DE: LIMA\nMONTO MAXIMO DE LA GARANTIA MOBILIARIA: US$. 165,000.00\nVALORIZACION DE LA GARANTIA MOBILIARIA: US$. 132,000.00\nDepositario: ${client.representanteLegal}`,
    autorizacion_pre_inscripcion: `CONSTITUCIÓN DE GARANTIA MOBILIARIA PRE INSCRITA DEL DECRETO LEGISLATIVO 1400 Y DEL REGLAMENTO APROBADO POR DECRETO SUPREMO 243-2019 EF\n\nDEUDOR GARANTE: ${client.razonSocial}, con RUC Nº ${client.ruc}, email ${client.email}, inscrita en la Partida N° 11081952 del Registro de Personas Jurídicas de Abancay.\nACREEDOR GARANTIZADO: DIVEIMPORT S.A., con RUC Nº 20502797230, email garantiamobiliariadi@divemotor.com.pe, inscrita en la Partida N° 11309981 del Registro de Personas Jurídicas de Lima.\n\n1.- GARANTIA MOBILIARIA PRIORITARIA DE ADQUISICION CONSTITUIDA\nOTORGANTE: ${client.razonSocial}\nMARCA: ${vehicle.marca}\nMODELO: ${vehicle.modelo}\nTIPO: CAMION, USADO\nNRO. MOTOR: 471922C0890763\nVIN: W1FKHLAD4R0729608\nNRO. PLACA: ${vehicle.placa || 'BZG794'}\n\nAUTORIZACION DE PRE INSCRIPCIÓN E INSCRIPCIÓN DE GARANTIA MOBILIARIA\nEL DEUDOR GARANTE autoriza al ACREEDOR GARANTIZADO, como usuario del SIGM, para ingresar, modificar, renovar o cancelar los respectivos avisos electrónicos referidos a la(s) Garantía(s) Mobiliaria(s) detallada(s) en el presente documento.`
  });

  // Contract States
  const [contractsGenerated, setContractsGenerated] = useState(false);
  const [contractContent, setContractContent] = useState({
    minuta: `Señor Notario.\nSírvase extender en sus Registros de Escrituras Pública, una por la cual conste, el Contrato de Reconocimiento de Deuda, Otorgamiento de Garantía Mobiliaria y, Fianza Solidaria, que otorgan:\n\nDe una parte el acreedor cuyas generales se detallan en el ANEXO 1, a quien en adelante se denominará DIVEIMPORT y,\nDe la otra parte el deudor cuyas generales se detallan en el ANEXO 1, a quien en adelante se le denominará EL(LOS) DEUDOR(ES);\n\nCon la intervención de el(los) fiador(es) solidario(s) cuyas generales se detallan en el ANEXO 1, a quien(es en conjunto) en adelante se le(s) denominará EL(LOS) FIADOR(ES) SOLIDARIO(S) y;\nEl(los) depositario(s) cuyas generales se detallan en el ANEXO 1, a quien(es en conjunto) en adelante se le(s) denominará EL(LOS) DEPOSITARIO(S); en los términos y condiciones siguientes.\n\nQueda expresamente convenido que, a la empresa Hemisferio Representantes Asociados S.A.C., con R.U.C. Nº 20513885262, email: hemisferioraperu@hotmail.com inscrita en la Partida Electrónica Nº 11919121 del Registro de Personas Jurídicas de Lima, con domicilio legal para estos efectos en Jr. Clovis N° 614, Distrito de Pueblo Libre, Provincia y Departamento de Lima, en adelante se le denominará el REPRESENTANTE (Ley de Garantía Mobiliaria).\n\nPRIMERA: ANTECEDENTES.\nEL(LOS) DEUDOR(ES) han adquirido de DIVEIMPORT unidad(es) vehicular(es) usada(s), conforme se detalla en el literal A.- (detalle de facturas) de las Condiciones Financieras del Reconocimiento de Deuda del ANEXO 1 que forma parte integrante del presente documento.\nEL(LOS) DEUDOR(ES) han pagado a la fecha la suma que se detalla en el ANEXO 1 (detalle de pago inicial) -de ser aplicable-.\nComo consecuencia de la operación de compraventa antes descrita, existe la obligación por parte de EL(LOS) DEUDOR(ES) del pago del saldo de la(s) factura(s) referida(s) en la presente Cláusula, el cual asciende a la suma que se detalla en el ANEXO 1 -saldo de factura(s)-.\n\nSEGUNDA: Respecto del detalle a que se refiere el literal A.- (detalle de facturas) de las Condiciones Financieras del Reconocimiento de Deuda del ANEXO 1.\nEn consideración a lo antes expuesto, por el presente documento, EL(LOS) DEUDOR(ES) reconocen adeudar a DIVEIMPORT la suma referida en la Cláusula precedente. Como las partes han convenido que la deuda antes referida sea pagada a plazos, EL(LOS) DEUDOR(ES) se comprometen a cancelarla conforme se detalla en el ANEXO 1 que forma parte integrante del presente documento.`,
    actaGM: `ACTA DE JUNTA GENERAL DE ACCIONISTAS - ${client.razonSocial}\n\nEN LA CIUDAD DE LIMA, SIENDO LAS 10:00 HORAS DEL DÍA...\n\nSE REUNIERON LOS ACCIONISTAS DE LA EMPRESA...\n\nACUERDO PRIMERO: APROBAR LA ADQUISICIÓN DE LA UNIDAD ${vehicle.modelo}...\nACUERDO SEGUNDO: FACULTAR AL REPRESENTANTE LEGAL PARA LA FIRMA DEL CONTRATO...`
  });
  const [notaryStatus, setNotaryStatus] = useState<'PENDIENTE' | 'ENVIADO'>('PENDIENTE');

  // Auto-switch to Anexos when all docs are ready
  const allDocsReady = Object.values(legalDocs).every((doc: any) => doc.status === 'COMPLETADO');
  
  useEffect(() => {
    if (allDocsReady && activeTab === 'legal') {
      const timer = setTimeout(() => {
        setActiveTab('anexos');
        toast.info("Documentación legal completa. Procediendo a Generación de Anexos.");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [allDocsReady, activeTab]);

  const handleQueryExternal = (docKey: keyof typeof legalDocs) => {
    setLegalDocs(prev => ({ 
      ...prev, 
      [docKey]: { ...prev[docKey], status: 'CONSULTANDO' } 
    }));
    
    setTimeout(() => {
      setLegalDocs(prev => ({ 
        ...prev, 
        [docKey]: { ...prev[docKey], status: 'COMPLETADO', syncDate: new Date().toLocaleString() } 
      }));
      toast.success(`Información de ${legalDocs[docKey].label} obtenida de fuente externa`);
    }, 1500);
  };

  const handleExtractFromFiori = (docKey: keyof typeof legalDocs) => {
    setLegalDocs(prev => ({ 
      ...prev, 
      [docKey]: { ...prev[docKey], status: 'CONSULTANDO' } 
    }));
    
    setTimeout(() => {
      setLegalDocs(prev => ({ 
        ...prev, 
        [docKey]: { ...prev[docKey], status: 'COMPLETADO', syncDate: new Date().toLocaleString() } 
      }));
      toast.success(`Información de ${legalDocs[docKey].label} extraída desde FIORI`);
    }, 1200);
  };

  const handleUploadDoc = (docKey: keyof typeof legalDocs) => {
    setLegalDocs(prev => ({ 
      ...prev, 
      [docKey]: { ...prev[docKey], status: 'COMPLETADO', syncDate: new Date().toLocaleString() } 
    }));
    toast.success(`Documento ${legalDocs[docKey].label} adjuntado correctamente`);
  };

  const handleCompleteAllDocs = () => {
    setLegalDocs(prev => {
      const newDocs = { ...prev };
      Object.keys(newDocs).forEach(key => {
        (newDocs as any)[key].status = 'COMPLETADO';
      });
      return newDocs;
    });
    toast.success("Todos los documentos legales han sido marcados como completados");
  };

  const [isMassiveSyncing, setIsMassiveSyncing] = useState(false);

  const handleMassiveSync = () => {
    setIsMassiveSyncing(true);
    toast.info("Iniciando sincronización masiva de fuentes externas...");
    
    setTimeout(() => {
      setLegalDocs(prev => {
        const newDocs = { ...prev };
        Object.keys(newDocs).forEach(key => {
          const doc = (newDocs as any)[key];
          if (doc.source === 'EXTERNA' || doc.source === 'FIORI') {
            doc.status = 'COMPLETADO';
            doc.syncDate = new Date().toLocaleString();
          }
        });
        return newDocs;
      });
      setIsMassiveSyncing(false);
      toast.success("Sincronización masiva completada con éxito");
    }, 3000);
  };

  const [isFioriLoading, setIsFioriLoading] = useState(false);
  const [fioriDocument, setFioriDocument] = useState<string | null>(null);

  const handleRequestBilling = (concept: 'unidad' | 'gastos' | 'gps') => {
    setBillingStatus(prev => ({ ...prev, [concept]: 'SOLICITADO' }));
    toast.success(`Facturación de ${concept} solicitada correctamente`);
  };

  const handleVisualizeFiori = () => {
    setIsFioriLoading(true);
    setTimeout(() => {
      setFioriDocument(`FACTURA ELECTRÓNICA - FIORI ERP\nNRO: F301-00008922\nCLIENTE: ${client.razonSocial}\nUNIDAD: ${vehicle.modelo}\nIMPORTE: $ ${vehicle.precio.toLocaleString()}\nESTADO: CONTABILIZADO\nFECHA: ${new Date().toLocaleDateString()}`);
      setIsFioriLoading(false);
      setBillingStatus(prev => ({ ...prev, unidad: 'FACTURADO' }));
      toast.success("Documento extraído de Fiori correctamente");
    }, 2000);
  };

  const handleGetLocation = () => {
    // Simulate SAP consumption
    setGpsLocation({ lat: -12.046374, lng: -77.042793 }); // Lima center
    toast.info("Ubicación obtenida desde SAP");
  };

  const handleActivateGPS = () => {
    setGpsStatus('SOLICITADO');
    toast.success("Activación de GPS solicitada al proveedor");
  };

  const handleActivateInsurance = () => {
    setInsuranceStatus('SOLICITADO');
    toast.success("Activación de Seguro solicitada automáticamente");
  };

  const handleGenerateAnnexes = () => {
    try {
      const mobiliarias = garantias.filter(g => g.type === 'Mobiliaria');
      
      const mobiliariaText = mobiliarias.length > 0 ? mobiliarias.map(g => 
        `OTORGANTE: ${g.propietario || client.razonSocial}\nMARCA: ${vehicle.marca}\nMODELO: ${g.modelo || vehicle.modelo}\nNRO. MOTOR: ${g.motor || 'OM471LA6'}\nNRO. PLACA: ${g.placa || vehicle.placa}\nVALORIZACION: US$. ${g.valorRealizable.toLocaleString()}\nPARTIDA N°: ${g.partida || '55195285'}`
      ).join('\n\n') : 'SIN UNIDADES REGISTRADAS';

      const avalesText = garantes.length > 0 ? garantes.map(g => 
        `${g.nombresApellidos} (${g.docIdentidad}), de estado civil ${g.estadoCivil || 'SOLTERO'}, con domicilio en ${g.direccion || 'CALLE REAL 123'}.`
      ).join('\n') : 'SIN AVALES REGISTRADOS';

      setAnnexesContent({
        hoja_financiera: `Créditos y Gestión Bancaria SUR\nInformación para la Elaboración de Contratos ${creditType || 'MUTUO'}\nVehículos USADO\n${solicitudId} / 2026\n\nVendedor: DIVEIMPORT S.A.\nDeudor: ${client.razonSocial}\n\nAvales y Fianzas:\n${avalesText}\n\nDetalle de Unidades:\n${mobiliariaText}\n\nCiudad: AREQUIPA\nFecha de contrato: ${new Date().toLocaleDateString()}\nNotaria Tratante: LADRON DE GUEVARA`,
        anexos_financieros: `ANEXO 1 - CONDICIONES FINANCIERAS\na) Acreedor: DIVEIMPORT S.A.\nb) Deudor: ${client.razonSocial}, RUC ${client.ruc}\nc) Fiador(es): ${avalesText}\n\nSALDO A FINANCIAR: US$ ${offer?.montoFinanciado?.toLocaleString() || '0.00'}\nPLAZO: ${offer?.plazo || '0'} meses\nCUOTA ESTIMADA: US$ ${offer?.cuotaMensual?.toLocaleString() || '0.00'}`,
        anexos_acta_gm: `ANEXO 2 - DETALLE DE GARANTIAS MOBILIARIAS\n${mobiliariaText}\n\nMONTO MAXIMO DE GARANTIA: US$. ${((offer?.montoFinanciado || 0) * 1.2).toLocaleString()}`,
        autorizacion_pre_inscripcion: `AUTORIZACION SIGM\nEL DEUDOR GARANTE ${client.razonSocial} autoriza la pre-inscripción de las siguientes unidades:\n${mobiliariaText}`
      });

      setAnnexesGenerated(true);
      setAnnexesStatus({
        hoja_financiera: 'GENERADO',
        anexos_financieros: 'GENERADO',
        anexos_acta_gm: 'GENERADO',
        autorizacion_pre_inscripcion: 'GENERADO'
      });
      toast.success("Anexos generados correctamente basados en la evaluación");
    } catch (error) {
      console.error("Error generating annexes:", error);
      toast.error("Error al generar los anexos. Verifique los datos de la evaluación.");
    }
  };

  const handleGenerateContracts = () => {
    try {
      const unifiedMinuta = `${contractContent.minuta}\n\n--- ANEXOS UNIFICADOS ---\n\n${annexesContent.anexos_financieros}\n\n${annexesContent.anexos_acta_gm}\n\n${annexesContent.autorizacion_pre_inscripcion}`;
      setContractContent(prev => ({ ...prev, minuta: unifiedMinuta }));
      setContractsGenerated(true);
      toast.success("Contratos generados y unificados con anexos");
    } catch (error) {
      console.error("Error generating contracts:", error);
      toast.error("Error al generar los contratos.");
    }
  };

  const handleSendToNotary = () => {
    setNotaryStatus('ENVIADO');
    toast.success("Contratos enviados automáticamente a la Notaría");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-200 bg-slate-50/50">
          {[
            { id: 'facturacion', label: 'Facturación', icon: DollarSign },
            { id: 'legal', label: 'Documentación Legal', icon: FileSearch },
            { id: 'gps_seguro', label: 'GPS & Seguro', icon: ShieldCheck },
            { id: 'anexos', label: 'Anexos', icon: FileText },
            { id: 'contratos', label: 'Contratos', icon: FileCheck },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-4 text-xs font-black uppercase tracking-widest transition-all
                ${activeTab === tab.id ? 'bg-white border-b-2 border-blue-600 text-blue-600' : 'text-slate-400 hover:text-slate-600'}
              `}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'facturacion' && (
              <motion.div key="fact" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Unit Billing */}
                  <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/30 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Facturación Unidad</h3>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${billingStatus.unidad === 'PENDIENTE' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {billingStatus.unidad}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold uppercase">
                        <span>Cotización:</span>
                        <span className="text-blue-600 cursor-pointer hover:underline">COT-992211</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold uppercase">
                        <span>Ficha de Venta:</span>
                        <span className="text-blue-600 cursor-pointer hover:underline">FV-0000334449</span>
                      </div>
                    </div>
                    {billingStatus.unidad === 'SOLICITADO' ? (
                      <button 
                        onClick={handleVisualizeFiori}
                        disabled={isFioriLoading}
                        className="w-full py-2 bg-indigo-600 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                      >
                        {isFioriLoading ? (
                          <Activity className="w-3 h-3 animate-pulse" />
                        ) : (
                          <Database className="w-3 h-3" />
                        )}
                        {isFioriLoading ? 'Sincronizando...' : 'Visualizar en Fiori'}
                      </button>
                    ) : billingStatus.unidad === 'FACTURADO' ? (
                      <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center justify-between">
                        <span className="text-[9px] font-black text-emerald-700 uppercase">Documento Listo</span>
                        <button 
                          onClick={() => setActiveAnnex('fiori_doc')}
                          className="text-[9px] font-black text-blue-600 uppercase hover:underline"
                        >
                          Ver Factura
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => handleRequestBilling('unidad')}
                        className="w-full py-2 bg-blue-600 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-colors"
                      >
                        Solicitar Facturación
                      </button>
                    )}
                  </div>

                  {/* Admin Expenses Billing */}
                  <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/30 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Gastos Administrativos</h3>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${billingStatus.gastos === 'PENDIENTE' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {billingStatus.gastos}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-medium">Incluye gastos de notaría, registros y gestión de crédito.</p>
                    <button 
                      onClick={() => handleRequestBilling('gastos')}
                      className="w-full py-2 bg-slate-800 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 transition-colors"
                    >
                      Solicitar Facturación
                    </button>
                  </div>

                  {/* GPS Billing */}
                  <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/30 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Facturación GPS</h3>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${billingStatus.gps === 'PENDIENTE' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {billingStatus.gps}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-medium">Costo de instalación y primer año de servicio GPS.</p>
                    <button 
                      onClick={() => handleRequestBilling('gps')}
                      className="w-full py-2 bg-slate-800 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 transition-colors"
                    >
                      Solicitar Facturación
                    </button>
                  </div>

                  {/* Programming Delivery Date */}
                  <div className="p-6 rounded-xl border border-blue-200 bg-blue-50/30 space-y-4 md:col-span-3">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Fecha de Entrega de Programación</h3>
                    </div>
                    <div className="flex items-center gap-4">
                      <input 
                        type="date" 
                        value={scheduledDeliveryDate}
                        onChange={(e) => setScheduledDeliveryDate(e.target.value)}
                        className="bg-white border border-blue-200 rounded-xl px-4 py-2 text-sm font-black text-blue-900 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                      <p className="text-[10px] text-blue-600 font-bold uppercase leading-relaxed max-w-md">
                        Esta fecha se utiliza para automatizar el disparo de la trama a la aseguradora y la activación del monitoreo GPS.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'gps_seguro' && (
              <motion.div key="gps" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* GPS Section */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Gestión de GPS</h3>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Unidad: {vehicle.modelo}</p>
                      </div>
                    </div>

                    <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/30 space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black text-slate-500 uppercase">Estado de Activación:</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${gpsStatus === 'INACTIVO' ? 'bg-slate-100 text-slate-600' : gpsStatus === 'SOLICITADO' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                          {gpsStatus}
                        </span>
                      </div>

                      <div className="space-y-4">
                        <button 
                          onClick={handleGetLocation}
                          className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 text-slate-700 rounded text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-colors"
                        >
                          <Activity className="w-4 h-4" />
                          Obtener Ubicación (SAP)
                        </button>

                        {gpsLocation && (
                          <div className="p-4 bg-blue-50 rounded border border-blue-100 flex items-center gap-4">
                            <div className="flex-1">
                              <p className="text-[10px] font-black text-blue-800 uppercase mb-1">Ubicación Actual:</p>
                              <p className="text-[10px] text-blue-600 font-bold tracking-tight">Lat: {gpsLocation.lat}, Lng: {gpsLocation.lng}</p>
                            </div>
                            <Globe className="w-6 h-6 text-blue-400" />
                          </div>
                        )}

                        <button 
                          onClick={handleActivateGPS}
                          disabled={gpsStatus !== 'INACTIVO'}
                          className="w-full py-3 bg-blue-600 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-colors disabled:opacity-50"
                        >
                          Solicitar Activación Automática
                        </button>
                        <p className="text-[9px] text-slate-400 font-bold uppercase text-center">
                          Inicio: {scheduledDeliveryDate} | Fin: {(() => {
                            const d = new Date(scheduledDeliveryDate);
                            d.setFullYear(d.getFullYear() + 1);
                            return d.toLocaleDateString();
                          })()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Insurance Section */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded bg-emerald-50 flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Gestión de Seguro</h3>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Activación Automática Post-Firma</p>
                      </div>
                    </div>

                    <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/30 space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black text-slate-500 uppercase">Estado de Seguro:</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${insuranceStatus === 'INACTIVO' ? 'bg-slate-100 text-slate-600' : insuranceStatus === 'SOLICITADO' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                          {insuranceStatus}
                        </span>
                      </div>

                      <div className="p-4 bg-emerald-50 rounded border border-emerald-100">
                        <p className="text-[10px] text-emerald-800 font-bold uppercase leading-relaxed">
                          Activación automática programada para: <span className="font-black underline">{scheduledDeliveryDate}</span>. La trama se enviará automáticamente a la aseguradora.
                        </p>
                      </div>

                      <button 
                        onClick={handleActivateInsurance}
                        disabled={insuranceStatus !== 'INACTIVO'}
                        className="w-full py-3 bg-emerald-600 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-colors disabled:opacity-50"
                      >
                        Confirmar Firma y Activar Seguro
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'legal' && (
              <motion.div key="legal" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">Requisitos Legales y Garantías</h3>
                  <div className="flex gap-3">
                    <button 
                      onClick={handleMassiveSync}
                      disabled={isMassiveSyncing}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all disabled:opacity-50 shadow-lg shadow-blue-100"
                    >
                      {isMassiveSyncing ? <Activity className="w-3 h-3 animate-pulse" /> : <RefreshCw className="w-3 h-3" />}
                      {isMassiveSyncing ? 'Sincronizando...' : 'Sincronización Masiva'}
                    </button>
                    <button 
                      onClick={handleCompleteAllDocs}
                      className="px-4 py-2 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
                    >
                      Simular Carga Completa
                    </button>
                  </div>
                </div>
                <div className="space-y-6">
                  {[
                    { 
                      title: 'Documentos Generales', 
                      docs: ['copia_literal', 'dni_representante', 'separacion_patrimonios', 'factura_venta'] 
                    },
                    { 
                      title: 'Unidades Seminuevas / Garantía Adicional', 
                      docs: ['sunarp_vehicular', 'sat_papeletas', 'pnp_captura', 'sigm_ruc', 'sigm_placa', 'registro_inmobiliario_negativo', 'factura_compra_dam', 'dj_propiedad'] 
                    },
                    { 
                      title: 'Garantía Real - Hipotecaria', 
                      docs: ['copia_literal_inmueble', 'cri_inmobiliario', 'tasacion_inmueble', 'autovaluo_pu_hr'] 
                    }
                  ].map((section, idx) => (
                    <div key={idx} className="space-y-3">
                      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">{section.title}</h3>
                      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-200">
                              <th className="px-4 py-3 text-[9px] font-black text-slate-500 uppercase tracking-widest">Documento</th>
                              <th className="px-4 py-3 text-[9px] font-black text-slate-500 uppercase tracking-widest">Fuente / Acción</th>
                              <th className="px-4 py-3 text-[9px] font-black text-slate-500 uppercase tracking-widest text-center">Sincronización</th>
                              <th className="px-4 py-3 text-[9px] font-black text-slate-500 uppercase tracking-widest text-center">Estado</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {section.docs.map((docKey) => {
                              const doc = legalDocs[docKey as keyof typeof legalDocs];
                              return (
                                <tr key={docKey} className="hover:bg-slate-50/50 transition-colors">
                                  <td className="px-4 py-3">
                                    <p className="text-[10px] font-bold text-slate-700 uppercase">{doc.label}</p>
                                  </td>
                                  <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                      {doc.source === 'EXTERNA' ? (
                                        <div className="flex items-center gap-3 bg-blue-50/50 p-2 rounded-xl border border-blue-100/50">
                                          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                                            <Globe className="w-4 h-4" />
                                          </div>
                                          <div className="flex flex-col">
                                            <span className="text-[8px] font-black text-blue-400 uppercase tracking-widest">Fuente: Externa</span>
                                            <button 
                                              onClick={() => handleQueryExternal(docKey as any)}
                                              disabled={doc.status === 'COMPLETADO' || doc.status === 'CONSULTANDO'}
                                              className="text-[10px] font-black text-blue-600 uppercase hover:underline disabled:text-slate-400 disabled:no-underline text-left"
                                            >
                                              {doc.status === 'CONSULTANDO' ? 'Consultando...' : 'Consultar SUNARP/SAT'}
                                            </button>
                                          </div>
                                        </div>
                                      ) : doc.source === 'FIORI' ? (
                                        <div className="flex items-center gap-3 bg-indigo-50/50 p-2 rounded-xl border border-indigo-100/50">
                                          <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
                                            <Database className="w-4 h-4" />
                                          </div>
                                          <div className="flex flex-col">
                                            <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest">Fuente: SAP/Fiori</span>
                                            <button 
                                              onClick={() => handleExtractFromFiori(docKey as any)}
                                              disabled={doc.status === 'COMPLETADO' || doc.status === 'CONSULTANDO'}
                                              className="text-[10px] font-black text-indigo-600 uppercase hover:underline disabled:text-slate-400 disabled:no-underline text-left"
                                            >
                                              Sincronizar Datos
                                            </button>
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-xl border border-slate-100">
                                          <div className="w-8 h-8 bg-slate-200 text-slate-600 rounded-lg flex items-center justify-center shadow-sm">
                                            <Upload className="w-4 h-4" />
                                          </div>
                                          <div className="flex flex-col">
                                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Fuente: Adjunto</span>
                                            <button 
                                              onClick={() => handleUploadDoc(docKey as any)}
                                              disabled={doc.status === 'COMPLETADO'}
                                              className="text-[10px] font-black text-slate-800 uppercase hover:underline disabled:text-slate-400 disabled:no-underline text-left"
                                            >
                                              Cargar Documento
                                            </button>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  </td>
                                  <td className="px-4 py-3 text-center">
                                    <span className="text-[9px] font-bold text-slate-400 uppercase">{doc.syncDate}</span>
                                  </td>
                                  <td className="px-4 py-3 text-center">
                                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${doc.status === 'PENDIENTE' ? 'bg-slate-100 text-slate-600' : doc.status === 'CONSULTANDO' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                      {doc.status}
                                    </span>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>

                {allDocsReady && (
                  <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <FileCheck className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-blue-900 uppercase tracking-widest">Documentación Lista</h4>
                        <p className="text-[10px] text-blue-700 font-bold uppercase">Se puede proceder a notificar a Back Office para la generación de anexos.</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveTab('anexos')}
                      className="px-8 py-3 bg-blue-600 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                    >
                      Ir a Generación de Anexos
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'anexos' && (
              <motion.div key="anexos" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">Generación Automática de Anexos</h3>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Basado en el tipo de crédito: {creditType || 'MUTUO'}</p>
                  </div>
                  {!annexesGenerated && (
                    <motion.button 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      onClick={() => {
                        if (!allDocsReady) {
                          toast.warning("Nota: La documentación legal no está marcada como completa, pero se generarán los anexos con la información disponible.");
                        }
                        handleGenerateAnnexes();
                      }}
                      className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
                    >
                      <FilePlus className="w-5 h-5" />
                      Generar Anexos para Back Office
                    </motion.button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { key: 'hoja_financiera', label: 'Hoja Financiera', desc: 'Resumen de condiciones para elaboración de contratos' },
                    { key: 'anexos_financieros', label: 'Anexos Financieros del Contrato', desc: 'Detalle de pagos, cronograma y unidades aseguradas' },
                    { key: 'anexos_acta_gm', label: 'Anexos del Acta de GM', desc: 'Detalle de las unidades pre-inscritas otorgadas como garantías' },
                    { key: 'autorizacion_pre_inscripcion', label: 'Autorización Pre Inscripción', desc: 'Detalle de unidades para registrarse en el SIGM' }
                  ].map((annex) => (
                    <div key={annex.key} className="p-6 rounded-xl border border-slate-200 bg-slate-50/30 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${annexesGenerated ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                          <FileText className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">{annex.label}</h4>
                          <p className="text-[10px] text-slate-400 font-medium leading-tight">{annex.desc}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${annexesGenerated ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}`}>
                          {annexesGenerated ? 'GENERADO' : 'PENDIENTE'}
                        </span>
                        {annexesGenerated && (
                          <div className="flex gap-2">
                            <button 
                              onClick={() => {
                                setActiveAnnex(annex.key);
                                setShowAnnexModal(true);
                              }}
                              className="p-2 bg-white border border-slate-200 rounded text-blue-600 hover:bg-blue-50 transition-colors"
                              title="Visualizar y Modificar"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => {
                                toast.info(`Descargando ${annex.label}...`);
                              }}
                              className="p-2 bg-white border border-slate-200 rounded text-slate-600 hover:bg-slate-50 transition-colors"
                              title="Descargar PDF"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {annexesGenerated && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-4">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-100">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-emerald-900 uppercase tracking-widest">Anexos Listos para Revisión</h4>
                      <p className="text-xs text-emerald-700 font-bold uppercase">Todos los documentos han sido generados y están listos para ser unificados en el contrato final.</p>
                    </div>
                    <button 
                      onClick={() => setActiveTab('contratos')}
                      className="px-12 py-4 bg-emerald-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200"
                    >
                      Proceder a Generación de Contratos
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
            {activeTab === 'contratos' && (
              <motion.div key="contratos" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">Elaboración de Contratos Finales</h3>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Área Legal: Revisión, Modificación y Envío a Notaría</p>
                  </div>
                  {!contractsGenerated ? (
                    <button 
                      onClick={handleGenerateContracts}
                      disabled={!annexesGenerated}
                      className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all disabled:opacity-50 shadow-lg shadow-indigo-100"
                    >
                      <FilePlus className="w-4 h-4" />
                      Generar Contrato Unificado
                    </button>
                  ) : (
                    <div className="flex gap-3">
                      <button 
                        onClick={handleSendToNotary}
                        disabled={notaryStatus === 'ENVIADO'}
                        className={`flex items-center gap-2 px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all
                          ${notaryStatus === 'ENVIADO' ? 'bg-slate-100 text-slate-400' : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xl shadow-emerald-200'}
                        `}
                      >
                        <Send className="w-4 h-4" />
                        {notaryStatus === 'ENVIADO' ? 'Enviado a Notaría' : 'Aprobar y Enviar a Notaría'}
                      </button>
                    </div>
                  )}
                </div>

                {contractsGenerated ? (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Minuta Editor */}
                      <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                        <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                              <FileText className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-black text-white uppercase tracking-widest">Editor de Contrato (Minuta + Anexos)</span>
                          </div>
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-slate-800 rounded text-slate-400 transition-colors" title="Descargar"><Download className="w-4 h-4" /></button>
                            <button className="p-2 hover:bg-slate-800 rounded text-slate-400 transition-colors" title="Guardar"><Save className="w-4 h-4" /></button>
                          </div>
                        </div>
                        <textarea 
                          value={contractContent.minuta}
                          onChange={(e) => setContractContent(prev => ({ ...prev, minuta: e.target.value }))}
                          className="w-full h-[600px] p-10 font-serif text-[12px] text-slate-700 leading-relaxed focus:outline-none resize-none bg-slate-50/10"
                          placeholder="Escriba o pegue el contenido del contrato aquí..."
                        />
                      </div>

                      {/* Side Panel for Legal */}
                      <div className="space-y-6">
                        <div className="p-6 bg-blue-50 border border-blue-100 rounded-2xl space-y-4">
                          <h4 className="text-[10px] font-black text-blue-900 uppercase tracking-widest">Instrucciones para Legal</h4>
                          <ul className="space-y-3">
                            {[
                              'Revisar que los datos del cliente coincidan con la Copia Literal.',
                              'Verificar que el cronograma de pagos esté actualizado.',
                              'Confirmar la Notaría asignada para el envío.',
                              'Modificar o complementar cualquier cláusula si es necesario.'
                            ].map((item, i) => (
                              <li key={i} className="flex gap-3 text-[10px] text-blue-700 font-bold leading-tight">
                                <div className="w-4 h-4 rounded-full bg-blue-200 flex-shrink-0 flex items-center justify-center text-[8px]">{i+1}</div>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-4">
                          <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Notaría Asignada</h4>
                          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <p className="text-[10px] font-black text-slate-800 uppercase">Notaría Ladron de Guevara</p>
                            <p className="text-[9px] text-slate-400 font-bold uppercase">Av. Arequipa 1234, Lima</p>
                          </div>
                          <div className="flex items-center justify-between text-[10px] font-bold uppercase">
                            <span className="text-slate-400">Estado de Envío:</span>
                            <span className={notaryStatus === 'ENVIADO' ? 'text-emerald-600' : 'text-amber-600'}>
                              {notaryStatus === 'ENVIADO' ? 'COMPLETADO' : 'PENDIENTE'}
                            </span>
                          </div>
                        </div>

                        {notaryStatus === 'ENVIADO' && (
                          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-6 bg-emerald-600 text-white rounded-2xl text-center space-y-3 shadow-xl shadow-emerald-100">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                              <CheckCircle2 className="w-6 h-6" />
                            </div>
                            <div>
                              <h4 className="text-xs font-black uppercase tracking-widest">Enviado con Éxito</h4>
                              <p className="text-[10px] font-bold opacity-90">El contrato ha sido enviado a la plataforma de la Notaría para su firma digital.</p>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-96 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50 space-y-4">
                    <div className="w-20 h-20 bg-slate-100 text-slate-300 rounded-full flex items-center justify-center">
                      <FilePlus className="w-10 h-10" />
                    </div>
                    <div className="text-center">
                      <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">Esperando Generación de Contrato</h4>
                      <p className="text-[10px] text-slate-400 font-medium max-w-xs mx-auto">Primero debe generar los anexos en la pestaña anterior para habilitar la unificación del contrato.</p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Annex Modal for Visualization and Modification */}
      <AnimatePresence>
        {showAnnexModal && activeAnnex && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="px-8 py-6 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-widest">
                    {activeAnnex === 'hoja_financiera' && 'Hoja Financiera'}
                    {activeAnnex === 'anexos_financieros' && 'Anexos Financieros'}
                    {activeAnnex === 'anexos_acta_gm' && 'Anexos Acta GM'}
                    {activeAnnex === 'autorizacion_pre_inscripcion' && 'Autorización Pre-inscripción'}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Visualización y Modificación del Documento</p>
                </div>
                <button 
                  onClick={() => setShowAnnexModal(false)}
                  className="p-2 hover:bg-slate-800 rounded-full text-slate-400 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Contenido del Documento</span>
                    <div className="flex gap-2">
                      <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600 transition-colors">
                        <Printer className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600 transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <textarea 
                    value={(annexesContent as any)[activeAnnex]}
                    onChange={(e) => setAnnexesContent(prev => ({ ...prev, [activeAnnex]: e.target.value }))}
                    className="w-full h-[400px] p-8 font-mono text-xs text-slate-700 leading-relaxed focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="px-8 py-6 bg-white border-t border-slate-200 flex justify-end gap-4">
                <button 
                  onClick={() => setShowAnnexModal(false)}
                  className="px-6 py-3 border border-slate-200 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={() => {
                    toast.success("Documento guardado correctamente");
                    setShowAnnexModal(false);
                  }}
                  className="px-8 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Guardar Cambios
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between pt-6 border-t border-slate-200">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 text-slate-600 font-black uppercase tracking-widest text-[10px] hover:text-slate-900 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Regresar a Aprobación
        </button>
        <button 
          onClick={onNext}
          disabled={notaryStatus !== 'ENVIADO'}
          className="flex items-center gap-2 px-10 py-3 bg-emerald-600 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 disabled:opacity-50"
        >
          Finalizar Formalización
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Fiori Document Modal */}
      <AnimatePresence>
        {activeAnnex === 'fiori_doc' && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden"
            >
              <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Database className="w-6 h-6" />
                  <h3 className="text-xl font-black uppercase tracking-tight">Documento Fiori ERP</h3>
                </div>
                <button onClick={() => setActiveAnnex(null)} className="p-2 hover:bg-white/10 rounded-full"><X className="w-6 h-6" /></button>
              </div>
              <div className="p-12 bg-slate-50">
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-inner font-mono text-sm whitespace-pre-wrap leading-relaxed text-slate-700">
                  {fioriDocument}
                </div>
                <div className="mt-8 flex justify-center gap-4">
                  <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all">
                    <Download className="w-4 h-4" /> Descargar PDF
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-all">
                    <Printer className="w-4 h-4" /> Imprimir
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StepSuccess({ solicitudId }: { solicitudId: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto text-center py-20"
    >
      <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-100">
        <CheckCircle2 className="w-12 h-12" />
      </div>
      <h2 className="text-4xl font-black text-slate-800 mb-4 uppercase tracking-tight">¡Solicitud Completada!</h2>
      <p className="text-slate-500 mb-12 text-lg">
        La solicitud <span className="font-mono font-black text-blue-600">#{solicitudId}</span> ha sido procesada exitosamente y enviada para su desembolso.
      </p>
      <div className="grid grid-cols-2 gap-4 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Estado</p>
          <p className="text-emerald-600 font-black uppercase">Desembolso</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Fecha Estimada</p>
          <p className="text-slate-800 font-black uppercase">24-48 Horas</p>
        </div>
      </div>
      <button 
        onClick={() => window.location.reload()}
        className="px-12 py-4 bg-slate-800 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-900 transition-all shadow-xl shadow-slate-200"
      >
        Finalizar Proceso
      </button>
    </motion.div>
  );
}

function StepTracking({ applications, onBack, onNew }: { 
  applications: CreditApplication[], 
  onBack: () => void,
  onNew: () => void
}) {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tight">Tracking de Solicitudes</h2>
          <p className="text-slate-500 text-sm font-medium">Monitoreo en tiempo real del flujo de crédito comercial</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={onNew}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Nueva Solicitud
          </button>
          <button className="px-6 py-3 bg-white border border-slate-200 rounded-xl font-black uppercase tracking-widest text-[10px] text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
            <Printer className="w-4 h-4" /> Exportar Reporte
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'En Simulación', count: 12, color: 'bg-amber-500', icon: Calculator },
          { label: 'En Evaluación', count: 5, color: 'bg-blue-500', icon: BarChart3 },
          { label: 'En Aprobación', count: 3, color: 'bg-indigo-500', icon: ShieldCheck },
          { label: 'Aprobados', count: 28, color: 'bg-emerald-500', icon: CheckCircle2 },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center text-white shadow-lg`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
              <p className="text-2xl font-black text-slate-800">{stat.count}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="relative w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar por cliente, RUC o ID..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-800 transition-all">Filtros</button>
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-800 transition-all">Ordenar</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID Solicitud</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Cliente / RUC</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Vehículo</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Monto</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Estado Actual</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Progreso</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="font-mono text-xs font-black text-blue-600">#{app.id}</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase">{app.date}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-xs font-black text-slate-800 uppercase truncate max-w-[220px]">{app.client}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{app.ruc}</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <Truck className="w-3.5 h-3.5 text-slate-300" />
                      <span className="text-[10px] font-bold text-slate-600 uppercase truncate max-w-[180px]">{app.vehicle}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-xs font-black text-slate-800">${app.amount.toLocaleString()}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest
                      ${app.status === 'Aprobado' ? 'bg-emerald-100 text-emerald-700' : 
                        app.status === 'Formalización' ? 'bg-blue-100 text-blue-700' : 
                        app.status === 'En Aprobación' ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'}
                    `}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden min-w-[80px]">
                        <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${app.progress}%` }} />
                      </div>
                      <span className="text-[10px] font-black text-slate-400">{app.progress}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <button className="p-2 hover:bg-white hover:shadow-md rounded-lg text-slate-400 hover:text-blue-600 transition-all">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="flex justify-center">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-8 py-3 text-slate-400 font-black uppercase tracking-widest text-[10px] hover:text-slate-600 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Volver al Proceso Actual
        </button>
      </div>
    </div>
  );
}
