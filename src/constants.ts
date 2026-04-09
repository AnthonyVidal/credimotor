import { ClientData, Vehicle, CreditOffer } from './types';

export const MOCK_CLIENT: ClientData = {
  ruc: '20123456789',
  cod: '49568789',
  razonSocial: 'TRANSPORTES LOGISTICOS S.A.C.',
  direccionFiscal: 'Av. Industrial 456, Lima, Perú',
  representanteLegal: 'JOSE VARGAS CABALLERO',
  actividadEconomica: 'Transporte de carga pesada a nivel nacional',
  email: 'j.vargas@translog.com.pe'
};

export const VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    tipo: 'Camión',
    subtipo: 'Remolcador',
    marca: 'Freightliner',
    modelo: 'Cascadia 125',
    placa: 'BZG-794',
    precio: 75000,
    imagen: 'https://picsum.photos/seed/truck1/800/600',
    fichaTecnica: ['Motor: Detroit DD15', 'Potencia: 455 HP', 'Transmisión: DT12 Automatizada', 'Ejes: 6x4']
  },
  {
    id: 'v2',
    tipo: 'Camión',
    subtipo: 'Rígido',
    marca: 'Mercedes-Benz',
    modelo: 'Actros 2645',
    placa: 'V4X-882',
    precio: 82000,
    imagen: 'https://picsum.photos/seed/truck2/800/600',
    fichaTecnica: ['Motor: OM 471', 'Potencia: 449 HP', 'Transmisión: PowerShift 3', 'Capacidad: 26 Ton']
  },
  {
    id: 'v3',
    tipo: 'Van',
    subtipo: 'Carga',
    marca: 'Mercedes-Benz',
    modelo: 'Sprinter 516',
    placa: 'F9L-102',
    precio: 45000,
    imagen: 'https://picsum.photos/seed/van1/800/600',
    fichaTecnica: ['Motor: OM 651', 'Potencia: 163 HP', 'Volumen: 14 m3', 'Carga útil: 2.5 Ton']
  }
];

export const OFFERS: CreditOffer[] = [
  {
    id: 'o1',
    entidad: 'Dive',
    cuotaMensual: 1850,
    montoInicial: 15000,
    montoFinanciado: 60000,
    plazo: 48,
    tea: 9.5,
    observaciones: 'Aprobación inmediata para flota Dive.',
    recomendada: true
  },
  {
    id: 'o2',
    entidad: 'BK',
    cuotaMensual: 1920,
    montoInicial: 12000,
    montoFinanciado: 63000,
    plazo: 48,
    tea: 10.2,
    observaciones: 'Flexibilidad en cuotas iniciales.'
  },
  {
    id: 'o3',
    entidad: 'Banco A',
    cuotaMensual: 1780,
    montoInicial: 20000,
    montoFinanciado: 55000,
    plazo: 60,
    tea: 8.9,
    observaciones: 'Sujeto a evaluación crediticia bancaria.'
  },
  {
    id: 'o4',
    entidad: 'Banco B',
    cuotaMensual: 2100,
    montoInicial: 10000,
    montoFinanciado: 65000,
    plazo: 36,
    tea: 11.5,
    observaciones: 'Tasa preferencial para clientes nuevos.'
  }
];
