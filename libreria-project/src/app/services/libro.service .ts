import { Injectable, signal } from '@angular/core';
import Libro from '../interfaces/libro.interface';

@Injectable({providedIn: 'root'})
export class BooksService {
    selectedBook = signal<Libro|null>(null)
}