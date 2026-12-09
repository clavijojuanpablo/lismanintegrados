// Organization chart (source: client's "ORGANIGRAMA 2026.pptx"). Update here when the team changes.
export interface OrgArea {
  title: string;
  icon: string;
  people?: string[];
  note?: string;
}

export const GERENCIA: OrgArea = { title: 'Gerencia', icon: 'award', people: ['María Asunción López'] };

export const UNIDAD_APOYO: OrgArea[] = [
  { title: 'Unidad de Apoyo', icon: 'hands-helping' },
  { title: 'Técnicos', icon: 'hands', people: ['Mónica Ochoa', 'Concepción Silos', 'Marzena Bieniek'] },
  {
    title: 'Encargados',
    icon: 'people-carry',
    people: ['Eva Ariza', 'Pedro Arturo Noguerol', 'Argenys Mayta', 'Eduardo Rosas', 'Ana Isabel García', 'Margarita Gonzalez'],
  },
  { title: 'Trabajadores', icon: 'users', note: 'Toda la plantilla del centro' },
];

export const RECURSOS_HUMANOS: OrgArea[] = [{ title: 'Recursos Humanos', icon: 'handshake', people: ['Marzena Bieniek'] }];
