import { Component, effect, inject, signal } from '@angular/core';
import { ApiRequestService } from '../../services/api-request.service';
import { LoaderComponent } from "../../components/loader/loader.component";
import { Maps } from '../../interfaces/map.interface';
import { environment } from '../../environment/environment';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { PageStateService } from '../../services/page-state.service';
import { FinishedDownloadMessageComponent } from "../../components/finished-download-message/finished-download-message.component";

@Component({
  selector: 'maps-page',
  templateUrl: './maps-page.component.html',
  imports: [LoaderComponent, NgClass, FinishedDownloadMessageComponent],
})
export class MapsPageComponent {

  apiRequestService = inject(ApiRequestService)
  pageStateService = inject(PageStateService)
  router = inject(Router)

  isLoading = signal(true)

  isActive = signal(1)

  //Control if file is downloaded
  isDownloading = signal(false)
  pdfExists = signal(false)

  getMapsEffect = effect((cleanUp) => {

    if (this.apiRequestService.apiMaps()) {
      this.setMaps(this.apiRequestService.apiMaps() ?? null)
      return
    }

    const maps = this.apiRequestService.getMaps()

    maps.subscribe({
      next: (data) => {
        this.apiRequestService.apiMaps.set(data)
        this.setMaps(data ?? null)
      },
      error: (err) => {
        console.log(err)
        console.log("SI")
      }
    })

  })

  setMaps(maps: Maps | null) {

    const map1Url = `${environment.apiUrl}${maps!.map1}`
    const map2Url = `${environment.apiUrl}${maps!.map2}`

    this.isLoading.set(false)

    setTimeout(() => {
      let iFrame1 = (document.getElementById("map1Frame") as HTMLIFrameElement)
      let iFrame2 = (document.getElementById("map2Frame") as HTMLIFrameElement)

      iFrame1.src = map1Url;
      iFrame2.src = map2Url;
    }, 1)

  }

  onGoBack() {
    this.router.navigate([`/indice${this.pageStateService.selectedIndice()}/resultados`])
  }

  async onDownloadPDF() {
    this.isDownloading.set(true)

    await this.generatePDF().then(r => {
      this.isDownloading.set(false)
      this.pdfExists.set(true)
    })

  }

  generatePDF() {
    return new Promise((resolve, reject) => {
      setTimeout(async () => {

        this.apiRequestService.getDownloads(
          this.apiRequestService.apiData()!.completitud,
          this.apiRequestService.apiData()!.preview
        ).subscribe((zipBlob: Blob) => {
          // Crear un blob y forzar descarga
          const blob = new Blob([zipBlob], { type: 'application/zip' });
          const url = window.URL.createObjectURL(blob);
    
          const a = document.createElement('a');
          a.href = url;
          a.download = 'registros.zip';
          a.click();
    
          window.URL.revokeObjectURL(url);

        });

        resolve(true)

      }, 2000);
    })
  }

}
