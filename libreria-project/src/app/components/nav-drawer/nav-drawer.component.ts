import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLinkActive, RouterOutlet } from '@angular/router';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'nav-drawer',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLinkActive,
    RouterLink
],
  templateUrl: './nav-drawer.component.html',
})
export class NavDrawerComponent { }
