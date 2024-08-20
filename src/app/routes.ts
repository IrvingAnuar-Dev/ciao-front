import { Routes } from '@angular/router';
import { loggedGuard } from './_core/guards/logged.guard';
import { authGuard } from './_core/guards/auth.guard';
import { teacherGuard } from './_core/guards/teacher.guard';
import { studentGuard } from './_core/guards/student.guard';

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
                path: 'register',
                loadComponent: () => import('./auth/register/register.component')
                .then(m => m.RegisterComponent)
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
                path: 'users',
                loadComponent: () => import('./pages/users/users.component')
                .then(m => m.UsersComponent)
            },
            {
                path: 'teachers',
                loadComponent: () => import('./pages/teachers/teachers.component')
                .then(m => m.TeachersComponent)
            },
            {
                path: 'tramit',
                loadComponent: () => import('./pages/documents/tramit/transmit.component')
                .then(m => m.TransmitComponent)
            },
            {
                path: 'groups-teacher', canActivate: [ teacherGuard ],
                loadComponent: () => import('./pages/groups-teacher/groups-teacher.component')
                .then(m => m.GroupsTeacherComponent)
            },
            {
                path: 'groups', canActivate: [ studentGuard ],
                loadComponent: () => import('./pages/groups-student/groups-student.component')
                .then(m => m.GroupsStudentComponent)
            },
            {
                path: 'payment-teacher',
                loadComponent: () => import('./pages/payments-teacher/payments-teacher.component')
                .then(m => m.PaymentsTeacherComponent)
            },
            {
                path: 'payments',
                loadComponent: () => import('./pages/payments/payments-students.component')
                .then(m => m.PaymentsStudentsComponent),
            },
            {
                path: 'diploma',
                loadComponent: () => import('./pages/diploma/diploma.component')
                .then(m => m.DiplomaComponent),
            },
            {
                path: 'diploma/groups/:id',
                loadComponent: () => import('./pages/groups/groups.component')
                .then(m => m.GroupsComponent),
            },
            {
                path: 'documents',
                loadComponent: () => import('./pages/documents/documents.component')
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
            {
                path: 'application-enrollment',
                loadComponent: () => import('./pages/application-enrollment/application-enrollment.component')
                .then(m => m.ApplicationEnrollmentComponent),
            },
        ],
    },

    {
        path: '**', loadComponent: () => import('./_view/not-found/not-found.component').then(m => m.NotFoundComponent)
    },
];
