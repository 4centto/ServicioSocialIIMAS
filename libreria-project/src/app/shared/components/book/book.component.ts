import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import Libro from '../../../interfaces/libro.interface';

@Component({
  selector: 'book',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './book.component.html',
})
export class BookComponent {
  libro = input.required<Libro>();

  selectBook = output()

  onSelectBook(){
    this.selectBook.emit()
  }
}
