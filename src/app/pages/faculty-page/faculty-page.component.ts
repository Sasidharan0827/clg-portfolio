import { Component } from '@angular/core';

import { FACULTY } from '../../data/portal-content';

@Component({
  selector: 'app-faculty-page',
  templateUrl: './faculty-page.component.html',
  styleUrls: ['./faculty-page.component.scss']
})
export class FacultyPageComponent {
  readonly faculty = FACULTY;
}
