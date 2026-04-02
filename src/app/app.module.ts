import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SiteFooterComponent } from './components/site-footer/site-footer.component';
import { SiteHeaderComponent } from './components/site-header/site-header.component';
import { AdmissionsPageComponent } from './pages/admissions-page/admissions-page.component';
import { CommunityPageComponent } from './pages/community-page/community-page.component';
import { FacultyPageComponent } from './pages/faculty-page/faculty-page.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { PortalShellComponent } from './pages/portal-shell/portal-shell.component';
import { ProgramsPageComponent } from './pages/programs-page/programs-page.component';
import { ResearchPageComponent } from './pages/research-page/research-page.component';

@NgModule({
  declarations: [
    AppComponent,
    PortalShellComponent,
    SiteHeaderComponent,
    SiteFooterComponent,
    HomePageComponent,
    ProgramsPageComponent,
    ResearchPageComponent,
    FacultyPageComponent,
    AdmissionsPageComponent,
    CommunityPageComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
