import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'home-carousel',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './home-carousel.component.html',
})
export class HomeCarouselComponent {

  imagesArray = [
    "imagen1.jpeg",
    "imagen2.jpeg"
  ]

}
