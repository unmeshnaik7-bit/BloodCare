import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DonorService } from '../../services/donor.service';

@Component({
  selector: 'app-find-donor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './find-donor.html',
  styleUrl: './find-donor.css'
})
export class FindDonor {

  selectedBloodGroup: string = '';

  donors: any[] = [];

  constructor(
    private donorService: DonorService
  ) {}

  searchDonors() {

    if(!this.selectedBloodGroup){
      alert('Please select blood group');
      return;
    }

    this.donorService
      .searchDonor(this.selectedBloodGroup)
      .subscribe({

        next:(data:any)=>{
          this.donors = data;
        },

        error:(err)=>{
          console.log(err);
        }

      });

  }

}