export const Menu = [
    {
        label: 'Dashboard',
        icon: 'fa-solid fa-chalkboard-teacher',
        routerLink: [ '/layout' ],
    },
    {
        label: 'Teachers',
        icon: 'fa-solid fa-chalkboard-teacher',
        routerLink: [ '/layout/teacher' ],
    },
    {
        label: 'Subjects',
        icon: 'fa-solid fa-book-open',
        routerLink: [ '/layout/subjects' ],
    },
    {
        label: 'Classes',
        icon: 'fa-solid fa-school',
        routerLink: [ '/layout/classes' ],
    },
    {
        label: 'Parents',
        icon: 'fa-solid fa-users',
        routerLink: [ '/layout/parents' ],
    },
    {
        label: 'Students',
        icon: 'fa-solid fa-user-graduate',
        routerLink: [ '/layout/students' ],
    },
    {
        label: 'Roles',
        icon: 'fa-solid fa-user-tag',
        routerLink: [ '/layout/roles' ],
    },
    {
        label: 'Library',
        icon: 'fa-solid fa-book',
        items: [
            {
                label: 'Buscar',
                icon: 'fa-solid fa-search',
                routerLink: [ '/layout/library' ],
            },
            {
                label: 'Prestamos',
                icon: 'fa-solid fa-hand-holding',
                routerLink: [ '/layout/loans-book' ],
            },
        ]
    },
    {
        label: 'Settings',
        icon: 'fa-solid fa-cog',
        routerLink: [ '/layout/settings' ],
    },
];
