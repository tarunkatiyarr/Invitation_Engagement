import { Routes } from '@angular/router';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { AdminLogin } from './pages/admin-login/admin-login';
import { Home } from './pages/home/home';
import { authGuard } from './guards/auth.guards';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'admin/login',
        component: AdminLogin
    },
    {
        path: 'admin/dashboard',
        component: AdminDashboard,
         canActivate: [authGuard]
    },
    {
        path: '',
        redirectTo: '',
        pathMatch: 'full'
    }
];
