import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { FindDonor } from './pages/find-donor/find-donor';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { BloodRequest } from './pages/blood-request/blood-request';
import { ViewRequests } from './pages/view-requests/view-requests';
import { MyRequests } from './pages/my-requests/my-requests';
import { MatchingRequests } from './pages/matching-requests/matching-requests';
import { AcceptedRequests } from './pages/accepted-requests/accepted-requests';
import { ProfileComponent } from './pages/profile/profile';
import { NotificationComponent } from './pages/notification/notification';

export const routes: Routes = [

  // ================= PUBLIC ROUTES =================
  { path: '', component: HomeComponent },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard },
  { path: 'find-donor', component: FindDonor },
  { path: 'request-blood', component: BloodRequest },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },

  // ================= USER FEATURES =================
  { path: 'view-requests', component: ViewRequests },
  { path: 'my-requests', component: MyRequests },
  { path: 'matching-requests', component: MatchingRequests },
  { path: 'accepted-requests', component: AcceptedRequests },
  { path: 'profile', component: ProfileComponent },
  { path: 'notification', component: NotificationComponent },

  // ================= ADMIN ROUTES =================
  {
    path: 'admin-login',
    loadComponent: () =>
      import('./admin/admin-login/admin-login').then(m => m.AdminLogin)
  },

  {
    path: 'admin-dashboard',
    loadComponent: () =>
      import('./admin/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard)
  },

  {
    path: 'manage-donors',
    loadComponent: () =>
      import('./admin/manage-donors/manage-donors').then(m => m.ManageDonors)
  },

  {
    path: 'manage-requests',
    loadComponent: () =>
      import('./admin/manage-requests/manage-requests').then(m => m.ManageRequests)
  }

];