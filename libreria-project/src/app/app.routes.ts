import { Routes } from '@angular/router';
import { NavDrawerComponent } from './components/nav-drawer/nav-drawer.component';

export const routes: Routes = [
    {
        path: "",
        redirectTo: "books",
        pathMatch: "full"
    }, {
        path: "books",
        title: "Libros",
        loadComponent: () => import("./pages/home-page/home-page.component"),
    }, {
        path: "login",
        title: "Login",
        loadComponent: () => import("./pages/login-page/login-page.component"),
    }, {
        path: "",
        component: NavDrawerComponent,
        children: [
            {
                path: "dashboard",
                title: "Dashboard",
                loadComponent: () => import("./pages/dashboard-page/dashboard-page.component"),
            }
        ],
    }, {
        path: "**",
        pathMatch: "full",
        redirectTo: "books"
    }
];