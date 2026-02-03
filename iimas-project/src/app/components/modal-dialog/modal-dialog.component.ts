import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'modal-dialog',
  standalone: true,
  imports: [
    CommonModule
],
  templateUrl: './modal-dialog.component.html',
})
export class ModalDialogComponent {

  modalTitle = input.required<string>();

}
