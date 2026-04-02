import { Component } from '@angular/core';

import { COMMUNITY_HIGHLIGHTS, PROGRAMS, STATS, STORIES } from '../../data/portal-content';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent {
  readonly stats = STATS;
  readonly programs = PROGRAMS;
  readonly stories = STORIES;
  readonly communityHighlights = COMMUNITY_HIGHLIGHTS;
}
