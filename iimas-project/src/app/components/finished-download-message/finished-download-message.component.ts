import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PageStateService } from '../../services/page-state.service';
import { ApiRequestService } from '../../services/api-request.service';

@Component({
  selector: 'finished-download-message',
  templateUrl: './finished-download-message.component.html'
})
export class FinishedDownloadMessageComponent {

  router = inject(Router)
  pageStateService = inject(PageStateService)
  apiRequestService = inject(ApiRequestService)

  onRestart(){

    this.pageStateService.selectedFiles.set(null)
    this.pageStateService.selectedIndice.set(1)
    this.apiRequestService.requestLoading.set(false)
    this.apiRequestService.apiMaps.set(null)
    this.apiRequestService.apiData.set(null)

    this.router.navigate([`/indice${1}`], {
      replaceUrl: true
    })
  }

}
