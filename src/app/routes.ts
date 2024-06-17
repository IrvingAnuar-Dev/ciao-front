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

        ],
    },

    {
        path: '**', loadComponent: () => import('./_view/not-found/not-found.component').then(m => m.NotFoundComponent)
    },
];
