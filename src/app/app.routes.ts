import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';
import { DASHBOARD_ROUTES } from './features/dashboard/dashboard.routes';
import { PRODUCT_ROUTES } from './features/products/product.routes';
import { USER_ROUTES } from './features/users/user.routes';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: DASHBOARD_ROUTES
    },
    {
        path: 'product',
        component: MainLayoutComponent,
        children: PRODUCT_ROUTES
    },
    {
        path: 'user',
        component: MainLayoutComponent,
        children: USER_ROUTES
    }
];
