import { Component } from '@angular/core';

import { COMMUNITY_HIGHLIGHTS } from '../../data/portal-content';

@Component({
  selector: 'app-community-page',
  templateUrl: './community-page.component.html',
  styleUrls: ['./community-page.component.scss']
})
export class CommunityPageComponent {
  readonly communityHighlights = COMMUNITY_HIGHLIGHTS;
}
