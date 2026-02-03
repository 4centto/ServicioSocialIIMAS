import { Component, inject, signal } from '@angular/core';
import { indices } from '../../interfaces/indices.interface';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { PageStateService } from '../../services/page-state.service';
import { NgClass } from '@angular/common';
import { ApiRequestService } from '../../services/api-request.service';

@Component({
  selector: 'nav-bar',
  templateUrl: './nav-bar.component.html',
  imports: [
    RouterLink,
    RouterLinkActive
]
})
export class NavBarComponent {
  indices = indices;
  pageStateService = inject(PageStateService);
  apiRequestService = inject(ApiRequestService)

  menuBurguer = signal(false)

  router = inject(Router)

  changeIndex(index: number){
    this.apiRequestService.apiData.set(null)
    this.apiRequestService.requestLoading.set(false)
    this.pageStateService.selectedIndice.set(index);
    this.pageStateService.selectedFiles.set(null)
  }
  
}
