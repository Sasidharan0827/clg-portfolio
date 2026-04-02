import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AdmissionsPageComponent } from './pages/admissions-page/admissions-page.component';
import { CommunityPageComponent } from './pages/community-page/community-page.component';
import { FacultyPageComponent } from './pages/faculty-page/faculty-page.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { PortalShellComponent } from './pages/portal-shell/portal-shell.component';
import { ProgramsPageComponent } from './pages/programs-page/programs-page.component';
import { ResearchPageComponent } from './pages/research-page/research-page.component';

const routes: Routes = [
  {
    path: '',
    component: PortalShellComponent,
    children: [
      { path: '', component: HomePageComponent },
      { path: 'programs', component: ProgramsPageComponent },
      { path: 'research', component: ResearchPageComponent },
      { path: 'faculty', component: FacultyPageComponent },
      { path: 'admissions', component: AdmissionsPageComponent },
      { path: 'community', component: CommunityPageComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
