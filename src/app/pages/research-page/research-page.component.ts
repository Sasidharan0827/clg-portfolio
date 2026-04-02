import { Component } from '@angular/core';

import { STORIES } from '../../data/portal-content';

@Component({
  selector: 'app-research-page',
  templateUrl: './research-page.component.html',
  styleUrls: ['./research-page.component.scss']
})
export class ResearchPageComponent {
  readonly stories = STORIES;
}
