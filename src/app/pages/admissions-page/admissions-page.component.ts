import { Component } from '@angular/core';

import { TIMELINE } from '../../data/portal-content';

@Component({
  selector: 'app-admissions-page',
  templateUrl: './admissions-page.component.html',
  styleUrls: ['./admissions-page.component.scss']
})
export class AdmissionsPageComponent {
  readonly timeline = TIMELINE;
}
