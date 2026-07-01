import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { FindDonor } from './pages/find-donor/find-donor';
import { Admin } from './pages/admin/admin';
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
  { path: '', component: HomeComponent },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard },
  { path: 'find-donor', component: FindDonor },
  { path: 'request-blood', component: BloodRequest },
  { path: 'admin', component: Admin },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'view-requests', component: ViewRequests },
  { path: 'my-requests',component:MyRequests},
  { path: 'matching-requests', component: MatchingRequests},
  { path: 'accepted-requests', component:AcceptedRequests},
  { path: 'profile' , component: ProfileComponent},
  { path: 'notification', component: NotificationComponent}

];
