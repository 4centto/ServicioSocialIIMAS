import { Injectable, signal } from '@angular/core';

@Injectable({providedIn: 'root'})
export class PageStateService {

    selectedIndice = signal<number>(1);
    selectedFiles = signal<File | null>(null);
}