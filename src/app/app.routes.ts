import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';
import { DASHBOARD_ROUTES } from './features/dashboard/dashboard.routes';
import { PRODUCT_ROUTES } from './features/products/product.routes';
import { USER_ROUTES } from './features/users/user.routes';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { LoginComponent } from './features/login/pages/login/login.component';
import { authGuard } from './core/guard/auth.guard';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        canActivate: [authGuard],
        children: DASHBOARD_ROUTES
    },
    {
        path: 'product',
        canActivate: [authGuard],
        component: MainLayoutComponent,
        children: PRODUCT_ROUTES
    },
    {
        path: 'user',
        canActivate: [authGuard],
        component: MainLayoutComponent,
        children: USER_ROUTES
    },
    {
        path: 'login',
        component: AuthLayoutComponent,
        children: [
            {
                path: '',
                component: LoginComponent
            }
        ]
    }
];
