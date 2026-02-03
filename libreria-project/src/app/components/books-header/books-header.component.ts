import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'books-header',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './books-header.component.html',
})
export class BooksHeaderComponent { }
