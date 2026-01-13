import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Home } from './components/home/home';

export const routes: Routes = [
    {
        path:'',
        component: Home
    },
    {
        path:'login',
        component: Login
    },
    {
        path: 'dashboard',
        component: Dashboard
    }
];
