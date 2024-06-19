export interface Teacher {
    id: number;
    name: string;
    lastName: string;
    phone: string;
    email: string;
    cedula: string;
    ine: string;
    role: any; // Puedes cambiar 'any' por el tipo de dato correcto si tienes definido el tipo de role
    sex: any; // Puedes cambiar 'any' por el tipo de dato correcto si tienes definido el tipo de sex
    curp: string;
}
