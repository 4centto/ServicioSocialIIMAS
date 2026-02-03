import { Component } from '@angular/core';
import { NavBarComponent } from "../../components/nav-bar/nav-bar.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'nav-bar-layout',
  templateUrl: './nav-bar-layout.component.html',
  imports: [NavBarComponent, RouterOutlet],
})
export class NavBarLayoutComponent { }
