export interface Teacher {
    id: string;
    nombre: string;
    cedula: string;
    grupos: 'High' | 'Medium' | 'Low';
    birthday: string;
    opcion: string;
}

export const TEACHERS: Teacher[] = [
    { id: 'FIG-123', nombre: 'Dra. Laura', cedula: 'Project 1', grupos: 'High', birthday: 'Dec 5', opcion: '...' },
    { id: 'FIG-122', nombre: 'Dr. Marco', cedula: 'Acme GTM', grupos: 'Low', birthday: 'Dec 5', opcion: '...' },
    { id: 'FIG-121', nombre: 'Dra. Lorena', cedula: 'Acme GTM', grupos: 'High', birthday: 'Dec 5', opcion: '...' },
    { id: 'FIG-120', nombre: 'Dr. Tapia', cedula: 'Website launch', grupos: 'Low', birthday: 'Dec 5', opcion: '...' },
    { id: 'FIG-119', nombre: 'Dr. Bocanegra', cedula: 'Design backlog', grupos: 'Medium', birthday: 'Dec 5', opcion: '...' },
    { id: 'FIG-118', nombre: 'Dr. Balcazar', cedula: 'Bug fixes', grupos: 'Medium', birthday: 'Dec 5', opcion: '...' },
    { id: 'FIG-117', nombre: 'Dra. Esposa del Dr Bocanegra', cedula: 'Bug fixes', grupos: 'Medium', birthday: 'Dec 5', opcion: '...' },
    { id: 'FIG-116', nombre: 'Mariana Sanchez Garcia', cedula: 'Bug fixes', grupos: 'Low', birthday: 'Dec 5', opcion: '...' }
];
