import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Routing/home/home.component';
import { DoctorsComponent } from './Routing/doctors/doctors.component';
import { PatientsComponent } from './Routing/patients/patients.component';
import { AppointmentsComponent } from './Routing/appointments/appointments.component';
import { ContactComponent } from './Routing/contact/contact.component';
import { authGuard } from './auth.guard';
import { canDeactivateGuard } from './candeactivate.guard';

const routes: Routes = [
  { path: 'home', component: HomeComponent },

  { path: 'doctors', component: DoctorsComponent,canDeactivate:[canDeactivateGuard] },
  { path: 'patients', component:PatientsComponent },
  { path: 'appointments', component: AppointmentsComponent },
  { path: 'contact', component: ContactComponent,canActivate:[authGuard] },
   
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { 
  
}
