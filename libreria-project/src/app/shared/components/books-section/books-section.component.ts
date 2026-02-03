import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BookComponent } from "../book/book.component";

@Component({
  selector: 'books-section',
  standalone: true,
  imports: [
    CommonModule
],
  templateUrl: './books-section.component.html',
})
export class BooksSectionComponent {

}
