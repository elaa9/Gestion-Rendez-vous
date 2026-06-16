import { Routes } from '@angular/router';
import { LoginComponent } from './pages/auth/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PatientFormComponent } from './pages/patients/patient-form/patient-form.component';
import { PatientDetailComponent } from './pages/patients/patient-detail/patient-detail.component';
import { RendezVousListComponent } from './pages/rendezvous/rendezvous-list/rendezvous-list.component';
import { RendezVousFormComponent } from './pages/rendezvous/rendezvous-form/rendezvous-form.component';
import { MedecinFormComponent } from './pages/medecins/medecin-form/medecin-form.component';
import { authGuard } from './auth.guard';
import { PatientListComponent } from './pages/patients/patient-list/patient-list.component';
import { MedecinListComponent } from './pages/medecins/medecin-list/medecin-list.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'patients', component: PatientListComponent },
      { path: 'patients/new', component: PatientFormComponent },
      { path: 'patients/edit/:id', component: PatientFormComponent },
      { path: 'patients/:id', component: PatientDetailComponent },
      { path: 'rendezvous', component: RendezVousListComponent },
      { path: 'rendezvous/new', component: RendezVousFormComponent },
      { path: 'rendezvous/edit/:id', component: RendezVousFormComponent },
      { path: 'medecins', component: MedecinListComponent },
      { path: 'medecins/new', component: MedecinFormComponent },
      { path: 'medecins/edit/:id', component: MedecinFormComponent },
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
