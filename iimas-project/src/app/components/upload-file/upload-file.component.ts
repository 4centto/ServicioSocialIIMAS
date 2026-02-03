import { Component, inject } from '@angular/core';
import { PageStateService } from '../../services/page-state.service';
import { Router } from '@angular/router';
import { ApiRequestService } from '../../services/api-request.service';
import { LoaderComponent } from "../loader/loader.component";

@Component({
  selector: 'upload-file',
  templateUrl: './upload-file.component.html',
  imports: [LoaderComponent]
})
export class UploadFileComponent {

  apiRequest = inject(ApiRequestService)
  pageStateService = inject(PageStateService);
  route = inject(Router)

  chooseFiles(data: FileList | null) {
    this.pageStateService.selectedFiles.set(data ? data[0] : null);
  }

  resetFiles(inputValue: HTMLInputElement){
    this.pageStateService.selectedFiles.set(null);
    inputValue.value = "";
  }

  continue(){
    if(!this.pageStateService.selectedFiles()) return;

    if(this.apiRequest.apiData()) {
      this.route.navigate([`/indice${this.pageStateService.selectedIndice()}/resultados`]);
    } else {
      //Obtenemos el archivo que el usuario selecciono
      this.apiRequest.uploadFile(this.pageStateService.selectedFiles()!)?.subscribe({
        next: (data) => {
          this.apiRequest.apiData.set(data)
          this.apiRequest.requestLoading.set(false)
          console.log(data)
        },
        error: (error) => {
          console.error('Error al subir el archivo:', error);
          alert(error.error.error || 'Error en el servidor');
          this.apiRequest.requestLoading.set(false)
        }
      })
    }

  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
  }

  onDrop(event: DragEvent, inputValue: HTMLInputElement) {
    event.preventDefault();

    if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      this.pageStateService.selectedFiles.set(event.dataTransfer.files[0])

      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(event.dataTransfer.files[0])
      inputValue.files = dataTransfer.files
    }
  }

}
