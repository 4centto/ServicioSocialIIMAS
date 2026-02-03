import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AddBookComponent } from "./components/add-book/add-book.component";
import { BooksSectionComponent } from "../../shared/components/books-section/books-section.component";
import Libros from '../../interfaces/libros';
import { BookComponent } from "../../shared/components/book/book.component";

@Component({
  selector: 'dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    AddBookComponent,
    BooksSectionComponent,
    BookComponent
],
  templateUrl: './dashboard-page.component.html',
})
export default class DashboardPageComponent {
  libros = Libros;
}
