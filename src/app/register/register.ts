import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {

  name = '';
  email = '';
  dob = '';
  gender = '';
  area = '';
  password = '';
  photo: File | null = null;

  captcha = '';
  enteredCaptcha = '';
  acceptedTerms = false;

  constructor(private router: Router) {
    this.generateCaptcha();
  }

  generateCaptcha() {
    this.captcha = Math.random().toString(36).substring(2, 7);
  }

  onFileSelected(event: any) {
    this.photo = event.target.files[0];
  }

  register() {

    // Check required fields
    if (!this.name || !this.email || !this.password) {
      alert('Please fill all required fields');
      return;
    }

    // Check Terms
    if (!this.acceptedTerms) {
      alert('Please accept Terms & Conditions');
      return;
    }

    // Check Captcha
    if (this.enteredCaptcha !== this.captcha) {
      alert('Invalid Captcha');
      this.generateCaptcha();
      return;
    }

    // Save user data
    localStorage.setItem('userEmail', this.email);
    localStorage.setItem('userPassword', this.password);

    // Success message
    alert('Registration Successful!');

    // Redirect to Login page
    this.router.navigate(['/']);
  }
}
