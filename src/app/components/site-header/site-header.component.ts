import { Component } from '@angular/core';

import { NAV_ITEMS } from '../../data/portal-content';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.component.html',
  styleUrls: ['./site-header.component.scss']
})
export class SiteHeaderComponent {
  readonly navItems = NAV_ITEMS;
}
