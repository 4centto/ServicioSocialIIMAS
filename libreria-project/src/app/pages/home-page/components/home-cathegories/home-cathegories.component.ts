import { CommonModule } from '@angular/common';
import { Component, effect, EventEmitter, input, Output, output } from '@angular/core';
import cathegories from '../../../../assets/cathegories.interface';

@Component({
  selector: 'home-cathegories',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './home-cathegories.component.html',
})
export class HomeCathegoriesComponent {
  cathegoriesArray = cathegories

  selectedCathegory = input.required<string>()
  @Output() cathegoryClicked = new EventEmitter()

  //Funcion que detecta la llamada al padre
  onHandleClicked(cathegory: string){
    this.cathegoryClicked.emit(cathegory)
  }

}
