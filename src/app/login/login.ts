import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  email = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router) {}

  login() {
    const savedEmail = localStorage.getItem('userEmail');
    const savedPassword = localStorage.getItem('userPassword');

    // Check if user registered
    if (!savedEmail || !savedPassword) {
      this.errorMessage = 'Please register first';
      return;
    }

    // Match credentials
    if (this.email === savedEmail && this.password === savedPassword) {
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage = 'Invalid Email or Password';
    }
  }
}
