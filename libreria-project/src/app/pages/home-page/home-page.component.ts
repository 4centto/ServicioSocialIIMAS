import { CommonModule } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { BooksHeaderComponent } from "../../components/books-header/books-header.component";
import { HomeCarouselComponent } from "./components/home-carousel/home-carousel.component";
import { HomeCathegoriesComponent } from "./components/home-cathegories/home-cathegories.component";
import { BooksFooterComponent } from "../../components/books-footer/books-footer.component";
import { ActivatedRoute, Router } from '@angular/router';
import { BooksSectionComponent } from "../../shared/components/books-section/books-section.component";
import Libros from '../../interfaces/libros';
import { BookComponent } from "../../shared/components/book/book.component";
import Libro from '../../interfaces/libro.interface';
import { BooksService } from '../../services/libro.service ';
import { BookInfoComponent } from "../../shared/components/book-info/book-info.component";

@Component({
  selector: 'home-page',
  standalone: true,
  imports: [
    CommonModule,
    BooksHeaderComponent,
    HomeCarouselComponent,
    HomeCathegoriesComponent,
    BooksFooterComponent,
    BooksSectionComponent,
    BookComponent,
    BookInfoComponent
],
  templateUrl: './home-page.component.html',
})
export default class HomePageComponent {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router)
  booksService = inject(BooksService)

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('c') ?? 'Todo';
  query = signal(this.queryParam);

  libros = Libros;

  onCathegoryClicked(cathegory: string){
    this.query.set(cathegory)
    this.router.navigate(["/books"], {
      queryParams: {
        c: cathegory
      }
    })
  }

  onSelectedLibro(libro: Libro){
    this.booksService.selectedBook.set(libro);
  }

}
