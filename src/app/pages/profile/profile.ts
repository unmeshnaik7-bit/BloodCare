import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DonorService } from '../../services/donor.service';
import Swal from 'sweetalert2';
import { CurrentUser } from '../../services/current-user';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule , RouterModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent implements OnInit {

  donor: any = {};
  selectedFile!: File;


  constructor(
    private donorService: DonorService,
    private curentUserService: CurrentUser

  ){}
  

  ngOnInit(): void {

    const user = this.curentUserService.getCurrentUser();
    if (user) {
      this.donor = (user);
    }
  }


  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if(input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }


  uploadImage() {
    if(!this.selectedFile) {
      Swal.fire(
        'Error',
        'Please select an image.',
        'error'
      );
      return;
    }
    const donorId = Number(localStorage.getItem('donorId'));
    
    this.donorService
    .uploadProfileImage(
      donorId,
      this.selectedFile
    )
    .subscribe({
      next: (response) => {
        const donorId = Number(localStorage.getItem('donorId'));
        this.donorService.getDonorById(donorId).subscribe({
          next: (updatedDonor: any) => {
            this.donor = updatedDonor;
             localStorage.setItem('currentUser',JSON.stringify(updatedDonor));

            Swal.fire(
              'Success','Profile uploaded successfully.',
              'success'
            );
          }
        });
      },
      error: (err) => {
        console.log(err);
        Swal.fire(
          'Error',
          'Image upload failed.',
          'error'
        );
      }
    })
  }

  //GET PROFILE IMAGE 

  getProfileImage(): string {
    if(this.donor.profileImage) {
      return `http://localhost:8080/uploads/profile/${this.donor.profileImage}`;
    }
    return `http://cdn-icons-png.flaticon.com/512/149/149071.png`;
  }
}