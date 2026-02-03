import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import categorias from '../../../../interfaces/categorias.interface';
import cathegories from '../../../../assets/cathegories.interface';

@Component({
  selector: 'add-book-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
],
  templateUrl: './add-book.component.html',
})
export class AddBookComponent {

  categorias = cathegories;

  fb = inject(FormBuilder)

  myForm = this.fb.group({
    name: [
      "",
      [
        Validators.required
      ]
    ],
    author: [
      "",
      [
        Validators.required
      ]
    ],
    year: [
      "",
      [
        Validators.required
      ]
    ],
    review: [
      "",
      [
        Validators.required
      ]
    ],
    stars: [
      0
    ],
    cathegories: this.fb.array([]),
  })

  cover = signal<null|File>(null);
  countercover = signal<null|File>(null)

  imprimirValores() {
    console.log(this.myForm.value)
    console.log(this.cover())
    console.log(this.countercover())
  }

  // Funcion para obtener el numero de estrellas que tiene el libro
  get getStars(): number {
    return this.myForm.get('stars')?.value ?? 0;
  }

  // Funcion para establecer el numero de estrellas del libro
  setStars(star: number){
    this.myForm.get('stars')!.setValue(star)
  }

  // Funcion que agrega una categoria al arreglo de categorias
  addCathegory(cathegory: string){
    const categoriesArray = this.myForm.get('cathegories') as FormArray;

    // Verificamos si la categoria que agregaremos ya existe
    const stringCathegories = categoriesArray.value as string[]

    if(stringCathegories.includes(cathegory)) return;

    // Agregamos la categoria si es que no existe
    categoriesArray.push(this.fb.control(cathegory));
  }

  // Funcion que quita la categoria que se haya seleccionado
  takeOutCathegory(index: number) {
    const categoriesArray = this.myForm.get('cathegories') as FormArray;
    categoriesArray.removeAt(index);
  }

  // Funcion que actualiza el valor del input
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.cover.set(input.files[0])
    }
  }

}
