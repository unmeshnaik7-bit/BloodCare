import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BloodRequestService } from '../../services/blood-request.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-blood-request',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './blood-request.html',
  styleUrl: './blood-request.css',
})
export class BloodRequest {
  patientName = '';
  bloodGroup = '';
  unitsNeeded = '';
  hospitalName = '';
  city = '';
  pincode = '';
  contactPersonName = '';
  contactNumber = '';
  alternateNumber = '';
  medicalCondition = '';

  constructor(private bloodRequestService: BloodRequestService,
    private router: Router

  ) {}

  submitRequest() {
    if(
      !this.patientName?.trim() ||
      !this.bloodGroup?.trim() ||
      !this.unitsNeeded  ||
      !this.hospitalName?.trim() ||
      !this.city?.trim() ||
      !this.pincode?.trim() ||
      !this.contactPersonName?.trim() ||
      !this.contactNumber?.trim() 

    ) {
      alert('Please fill in all required fields.');
      return;
    }
    const donorId = Number(localStorage.getItem('donorId'));
    const requestData = {
      patientName: this.patientName,
      bloodGroup: this.bloodGroup,
      unitsNeeded: this.unitsNeeded,
      hospitalName: this.hospitalName,
      city: this.city,
      pincode: this.pincode,
      contactPersonName: this.contactPersonName,
      contactNumber: this.contactNumber,
      alternateNumber: this.alternateNumber,
      medicalCondition: this.medicalCondition,
      donorId: donorId
    };

    console.log(requestData);

    this.bloodRequestService.createRequest(requestData).subscribe({
      next: (response: any) => {
        console.log('Blood Request Submitted', response);

        alert('Blood Request Submitted Successfully');
        this.router.navigate(['/view-requests']);

        this.resetForm();
      },

      error: (error: any) => {
        console.error(error);

        alert('Failed To Submit Blood Request');
      },
    });
  }

  resetForm() {
    this.patientName = '';
    this.bloodGroup = '';
    this.unitsNeeded = '';
    this.hospitalName = '';
    this.city = '';
    this.pincode = '';
    this.contactPersonName = '';
    this.contactNumber = '';
    this.alternateNumber = '';
    this.medicalCondition = '';
  }
}
