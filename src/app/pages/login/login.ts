import { Component } from '@angular/core';
import { FormGroup, FormsModule } from '@angular/forms';
import { DonorService } from '../../services/donor.service';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { CurrentUser } from '../../services/current-user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule ,CommonModule , RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  emailOrphone: string = '';
  password: string = '';
  showPassword: boolean = false;

  constructor(
    private donorService: DonorService,
    private router: Router,
    private currentUserService: CurrentUser
  ) {}

login() {

  const data = {
    emailOrPhone: this.emailOrphone.trim(),
    password: this.password.trim(),
  };

  this.donorService.login(data).subscribe({

    next: (response: any) => {

      this.currentUserService.setCurrentUser(response);

      Swal.fire({
        icon: 'success',
        title: 'Login Successful',
        text: 'Welcome to BloodCare!',
        timer: 1500,
        showConfirmButton: false
      });

      this.router.navigate(['/dashboard']);

    },

    error: () => {

      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: 'Invalid Email/Phone or Password.'
      });

    }

  });

}
}
