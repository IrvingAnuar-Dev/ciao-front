import { Routes } from '@angular/router';
import { loggedGuard } from './_core/guards/logged.guard';
import { authGuard } from './_core/guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'auth', pathMatch: 'full' },
    {
        canActivate: [ loggedGuard ], path: 'auth', children: [
            {
                path: '',
                loadComponent: () => import('./auth/login/login.component')
                .then(m => m.LoginComponent)
            },
            {
                path: 'forgot-password',
                loadComponent: () => import('./auth/forgot-password/forgot-password.component')
                .then(m => m.ForgotPasswordComponent)
            },
            {
                path: 'reset-password/:token/:email',
                loadComponent: () => import('./auth/reset-password/reset-password.component')
                .then(m => m.ResetPasswordComponent)
            },
        ]
    },

    {
        path: 'layout', canActivate: [ authGuard ],
        loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
        children: [
            {
                path: 'dashboard',
                loadComponent: () => import('./pages/layout/layout.component')
                .then(m => m.LayoutComponent),
            },
            {
                path: 'students',
                loadComponent: () => import('./pages/students/students.component')
                .then(m => m.StudentsComponent)
            },
            {
                path: 'teachers',
                loadComponent: () => import('./pages/teachers/teachers.component')
                .then(m => m.TeachersComponent)
            },
            {
                path: 'payments',
                loadComponent: () => import('./pages/groups/groups.component')
                .then(m => m.GroupsComponent),
            },
            {
                path: 'classes',
                loadComponent: () => import('./pages/groups/groups.component')
                .then(m => m.GroupsComponent),
            },
            {
                path: 'documents',
                loadComponent: () => import('./pages/registration/documents/documents.component')
                .then(m => m.DocumentsComponent),
            },
            {
                path: 'qualifications',
                loadComponent: () => import('./pages/qualifications/qualifications.component')
                .then(m => m.QualificationsComponent),
            },
            {
                path: 'profile',
                loadComponent: () => import('./pages/general-information/general-information.component')
                .then(m => m.GeneralInformationComponent),
            },
        ],
    },

    {
        path: '**', loadComponent: () => import('./_view/not-found/not-found.component').then(m => m.NotFoundComponent)
    },
];
