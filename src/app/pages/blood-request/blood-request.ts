import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BloodRequestService } from '../../services/blood-request.service';
import { Router } from '@angular/router';
import { CurrentUser } from '../../services/current-user';
import Swal from 'sweetalert2';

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
    private router: Router,
    private cdr: ChangeDetectorRef,
    private currentUserService: CurrentUser
    

  ) {}



  hospitalList = [
  {
    name: 'AIIMS Bhubaneswar',
    city: 'Bhubaneswar',
    pincode: '751019'
  },
  {
    name: 'Apollo Hospitals Bhubaneswar',
    city: 'Bhubaneswar',
    pincode: '751005'
  },
  {
    name: 'SUM Ultimate Medicare',
    city: 'Bhubaneswar',
    pincode: '751003'
  },
  {
    name: 'Kalinga Institute of Medical Sciences (KIMS)',
    city: 'Bhubaneswar',
    pincode: '751024'
  },
  {
    name: 'Capital Hospital',
    city: 'Bhubaneswar',
    pincode: '751001'
  },
  {
    name: 'AMRI Hospitals Bhubaneswar',
    city: 'Bhubaneswar',
    pincode: '751013'
  },
  {
    name: 'Hi-Tech Medical College & Hospital',
    city: 'Bhubaneswar',
    pincode: '751025'
  },
  {
    name: 'Kar Clinic & Hospital',
    city: 'Bhubaneswar',
    pincode: '751001'
  },
  {
    name: 'Care Hospitals Bhubaneswar',
    city: 'Bhubaneswar',
    pincode: '751007'
  },
  {
    name: 'Sunshine Hospital Bhubaneswar',
    city: 'Bhubaneswar',
    pincode: '751023'
  }
];


onHospitalChange() {
  const selectedHospital = this.hospitalList.find(hospital => hospital.name === this.hospitalName);
  if (selectedHospital) {
    this.city = selectedHospital.city;
    this.pincode = selectedHospital.pincode;
  }
}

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
      Swal.fire({
        title: 'Please fill in all required fields.',
        icon: 'warning'
      });
      return;
    }
   // const donorId = Number(localStorage.getItem('donorId'));
   const user = this.currentUserService.getCurrentUser();
   if(!user){
    Swal.fire({

      title: 'Please Login',
      text: 'You need to be logged in to submit a blood request.',
      icon: 'warning',
      confirmButtonText: 'Go to login'
    }).then(()=> {
      this.router.navigate(['/login']);
    });
    return;
   }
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
      donorId: user.id
    };

    console.log(requestData);

    this.bloodRequestService.createRequest(requestData).subscribe({
      next: (response: any) => {
        console.log('Blood Request Submitted', response);
        Swal.fire({
          title: 'Success!',
          text: 'Blood request submitted successfully.',
          icon: 'success',
        });
        this.router.navigate(['/view-requests']);

        this.resetForm();
      },

      error: (error: any) => {
        console.error(error);

        Swal.fire({
          title: 'Error!',
          text: 'Failed to submit blood request.',
          icon: 'error',
        });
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
