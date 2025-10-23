import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PollutionListComponent } from './components/pollution-list/pollution-list.component';
import { PollutionDetailComponent } from './components/pollution-detail/pollution-detail.component';
import { PollutionFormComponent } from './components/pollution-form/pollution-form.component';

const routes: Routes = [
  { path: '', redirectTo: 'pollutions', pathMatch: 'full' },
  { path: 'pollutions', component: PollutionListComponent },
  { path: 'pollutions/:id', component: PollutionDetailComponent },
  { path: 'pollution-form', component: PollutionFormComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
