import { Component } from '@angular/core';
import { FormGroup, FormsModule } from '@angular/forms';
import { DonorService } from '../../services/donor.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CurrentUser } from '../../services/current-user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  emailOrphone: string = '';
  password: string = '';

  constructor(
    private donorService: DonorService,
    private router: Router,
    private currentUserService: CurrentUser
  ) {}

  login() {
    console.log('Login button clicked');
    if (!this.emailOrphone || !this.password) {
      Swal.fire('Error!', 'Please enter email/phone and password', 'error');
      return;
    }

    const data = {
      emailOrPhone: this.emailOrphone,
      password: this.password,
    };

    this.donorService.login(data).subscribe({
      next: (response: any) => {
        console.log("login response:", response);
        if (response) {
          // localStorage.setItem('name',response.name);
          // localStorage.setItem('bloodGroup',response.bloodGroup);
          // localStorage.setItem('donorId', response.id.toString());
          this.currentUserService.setCurrentUser(response);
          console.log('donorId');

          
          Swal.fire('Success!', 'Login successful', 'success');
          this.router.navigate(['/dashboard']);
        } else {
          Swal.fire('Error!', 'Invalid credentials', 'error');
        }
      },
      error: (error) => {
        alert('invalid credentials. Please try again.');
      },
    });
  }
}
