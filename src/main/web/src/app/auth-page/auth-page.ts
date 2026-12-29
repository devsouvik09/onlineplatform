import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-auth-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.scss',
})
export class AuthPage {
  protected mode: 'login' | 'signup' = 'login';
  protected name = '';
  protected email = '';
  protected password = '';
  protected status = '';

  constructor() {
    const route = inject(ActivatedRoute);
    route.data.subscribe((data) => {
      this.mode = data['mode'] === 'signup' ? 'signup' : 'login';
      this.status = '';
    });
  }

  protected submit(): void {
    this.status = 'Account access is not connected yet. Please try again later.';
  }
}
