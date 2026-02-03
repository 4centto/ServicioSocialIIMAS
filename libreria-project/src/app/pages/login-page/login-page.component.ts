import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { RouterLink } from '@angular/router';

@Component({
  selector: 'login-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login-page.component.html',
})
export default class LoginPageComponent {

  fb = inject(FormBuilder)

  myForm = this.fb.group({
    username: [
      "",
      [
        Validators.required
      ]
    ],
    password: [
      "",
      [
        Validators.required
      ]
    ]
  })

}
