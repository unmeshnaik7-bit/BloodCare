import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { DonorService } from '../../services/donor.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  donorForm: FormGroup;
  age = 0;

  // New properties to connect dynamically with your modern HTML theme additions
  passwordStrengthLabel = 'Weak';
  passwordStrengthSegments = 1; // 1 = Weak (Red), 2 = Medium (Amber), 3 = Strong (Green)
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private donorService: DonorService,
    private router: Router
  ) {

    this.donorForm = this.fb.group({
      name: ['', Validators.required],
      gender: ['', Validators.required],
      age: [''],
      date_of_birth: ['', Validators.required],
      bloodGroup: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      state: ['', Validators.required],
      district: ['', Validators.required],
      city: ['', Validators.required],
      pincode: ['', Validators.required],
      weight: ['', Validators.required],
      available: [true],
      password: ['', [Validators.required, Validators.minLength(6)]],
      cmpassword: ['', Validators.required]
    });

    // Listen to password alterations to dynamically adjust the layout security indicator
    this.donorForm.get('password')?.valueChanges.subscribe((value) => {
      this.evaluatePasswordStrength(value);
    });
  }

  calculateAge(event: any) {
    if (!event.target.value) return;

    const birthDate = new Date(event.target.value);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    this.age = age;

    this.donorForm.patchValue({
      age: age
    });
  }

  // Live checker to feed metrics to your premium progress indicator bars
  evaluatePasswordStrength(password: string): void {
    if (!password) {
      this.passwordStrengthLabel = 'Weak';
      this.passwordStrengthSegments = 1;
      return;
    }

    let points = 0;
    if (password.length >= 6) points++;
    if (/[A-Z]/.test(password)) points++;
    if (/[0-9]/.test(password)) points++;
    if (/[!@#$%^&*(),.?":{}|<>.]/.test(password)) points++;

    if (points <= 2) {
      this.passwordStrengthLabel = 'Weak';
      this.passwordStrengthSegments = 1;
    } else if (points === 3) {
      this.passwordStrengthLabel = 'Medium';
      this.passwordStrengthSegments = 2;
    } else {
      this.passwordStrengthLabel = 'Strong';
      this.passwordStrengthSegments = 3;
    }
  }

  onSubmit() {
    if (this.donorForm.invalid) {
      alert('Please fill all required fields');
      return;
    }

    if (
      this.donorForm.value.password !==
      this.donorForm.value.cmpassword
    ) {
      alert('Passwords do not match');
      return;
    }

    this.donorService
      .registerDonor(this.donorForm.value)
      .subscribe({
        next: (response) => {
          console.log(response);
          alert('Registration Successful');
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error(error);
          alert('Registration Failed');
        }
      });
  }
}