import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DonorService } from '../../services/donor.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  donorForm: FormGroup;
  age = 0;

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
  }

  calculateAge(event: any) {

    const birthDate = new Date(event.target.value);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    this.age = age;

    this.donorForm.patchValue({
      age: age
    });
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