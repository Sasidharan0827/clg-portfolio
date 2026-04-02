import { Component } from '@angular/core';

import { PROGRAMS } from '../../data/portal-content';

@Component({
  selector: 'app-programs-page',
  templateUrl: './programs-page.component.html',
  styleUrls: ['./programs-page.component.scss']
})
export class ProgramsPageComponent {
  readonly programs = PROGRAMS;
}
