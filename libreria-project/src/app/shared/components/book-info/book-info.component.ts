import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { BooksService } from '../../../services/libro.service ';

@Component({
  selector: 'book-info',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './book-info.component.html',
})
export class BookInfoComponent {

  booksService = inject(BooksService)

}
