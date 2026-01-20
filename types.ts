
export enum WoodType {
  PINUS = 'Pinus',
  EUCALIPTO = 'Eucalipto',
  VIROLA = 'Virola',
  MISTO = 'Misto'
}

export enum DefectType {
  DELAMINACAO = 'Delaminação',
  NOS_SOLTOS = 'Nós Soltos',
  FUROS = 'Furos de Inseto',
  ESQUADRO = 'Erro de Esquadro',
  MANCHAS = 'Manchas/Bolor',
  ESPESSURA = 'Variação de Espessura'
}

export enum InspectionStatus {
  APROVADO = 'Aprovado',
  REPROVADO = 'Reprovado',
  RETRABALHO = 'Retrabalho'
}

export interface InspectionRecord {
  id: string;
  timestamp: number;
  batchId: string;
  inspector: string;
  woodType: WoodType;
  thickness: number; // in mm
  dimensions: string; // e.g., 2440x1220
  defects: DefectType[];
  status: InspectionStatus;
  notes: string;
  imageUrl?: string;
}
