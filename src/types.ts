export interface ClientData {
  ruc: string;
  cod: string;
  razonSocial: string;
  direccionFiscal: string;
  representanteLegal: string;
  actividadEconomica: string;
  email: string;
  isVIC?: boolean;
}

export interface Vehicle {
  id: string;
  tipo: 'Camión' | 'Bus' | 'Van' | 'Auto';
  subtipo: string;
  marca: string;
  modelo: string;
  placa?: string;
  precio: number;
  imagen: string;
  fichaTecnica: string[];
}

export interface CreditOffer {
  id: string;
  entidad: 'Dive' | 'BK' | 'Banco A' | 'Banco B';
  cuotaMensual: number;
  montoInicial: number;
  montoFinanciado: number;
  plazo: number;
  tea: number;
  observaciones: string;
  recomendada?: boolean;
}

export enum AppStep {
  FIORI_QUOTATION = 0,
  QUOTATION_MANAGEMENT = 1,
  OFFERS = 2,
  APPLICATION_SUMMARY = 3,
  DOCUMENT_UPLOAD = 4,
  EVALUATION = 5,
  APPROVAL = 6,
  FORMALIZATION = 7,
  TRACKING = 8,
  SUCCESS = 9
}

export interface CreditApplication {
  id: string;
  client: string;
  ruc: string;
  vehicle: string;
  amount: number;
  status: 'Simulación' | 'Evaluación' | 'Espera Tasación' | 'En Aprobación' | 'Aprobado' | 'Formalización' | 'Legal' | 'Notaría';
  date: string;
  progress: number;
}
