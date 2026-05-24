// app.routes.ts
import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { Produits } from './pages/produits/produits';

import { DetailProduit } from './pages/detail-produit/detail-produit';
import { Contact } from './pages/contact/contact';
import { Login } from './pages/login/login';
import { Admin } from './pages/admin/admin';

import { PageIntrouvable } from './pages/page-introuvable/page-introuvable';

import { authGuard } from './auth-guard';
export const routes: Routes = [
// Redirection racine vers /accueil
{ path: '', redirectTo: 'accueil', pathMatch: 'full' },
// Routes principales
{ path: 'accueil', component: Accueil },
{ path: 'produits', component: Produits },
{ path: 'contact', component: Contact},
{ path: 'login', component: Login},
// Route avec paramètre dynamique :id
{ path: 'produits/:id', component: DetailProduit},
// Route protégée par un Guard
{ path: 'admin', component: Admin,
canActivate: [authGuard] },
// Wildcard — TOUJOURS EN DERNIER !
{ path: '**', component: PageIntrouvable },
];