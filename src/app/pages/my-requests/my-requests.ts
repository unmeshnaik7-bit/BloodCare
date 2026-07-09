import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BloodRequestService } from '../../services/blood-request.service';
import Swal from 'sweetalert2';
import { CurrentUser } from '../../services/current-user';

@Component({
  selector: 'app-my-requests',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-requests.html',
  styleUrl: './my-requests.css',
})
export class MyRequests implements OnInit {
  requests: any[] = [];

  title = Math.random();

  constructor(
    private bloodRequestService: BloodRequestService,
    private cdr: ChangeDetectorRef,
    private currentUserService: CurrentUser
  ) {}

  ngOnInit(): void {
    const user = this.currentUserService.getCurrentUser();

    console.log('RAW VALUE =', user);
    console.log('TYPE =', typeof user);

    if (!user) {
      console.log('No user logged in user found');
      return;
    }
    const donorId = user.id;
    console.log('DONOR ID =', donorId);
    this.bloodRequestService.getMyRequest(donorId).subscribe({
      next: (data: any) => {
        this.requests = data;

        this.cdr.detectChanges();
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  // DELETE REQUEST

  // DELETE REQUEST

  deleteRequest(id: number): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this request!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.bloodRequestService.deleteRequest(id).subscribe({
          next: () => {
            this.requests = this.requests.filter((request) => request.id !== id);

            this.cdr.detectChanges();

            Swal.fire({
              title: 'Deleted!',
              text: 'Request deleted successfully.',
              icon: 'success',
            });
          },

          error: (err) => {
            console.log(err);

            Swal.fire({
              title: 'Error!',
              text: 'Delete failed.',
              icon: 'error',
            });
          },
        });
      }
    });
  }

  //UPDATE REQUEST

  // UPDATE REQUEST

  updateRequest(request: any): void {
    Swal.fire({
      title: 'Edit Request',

      html: `
      <input
        id="patientName"
        class="swal2-input"
        placeholder="Patient Name"
        value="${request.patientName}">

      <input
        id="bloodGroup"
        class="swal2-input"
        placeholder="Blood Group"
        value="${request.bloodGroup}">

      <input
        id="unitsNeeded"
        class="swal2-input"
        placeholder="Units Needed"
        value="${request.unitsNeeded}">

      <input
        id="hospitalName"
        class="swal2-input"
        placeholder="Hospital Name"
        value="${request.hospitalName}">

      <input
        id="contactNumber"
        class="swal2-input"
        placeholder="Contact Number"
        value="${request.contactNumber}">

    
    `,

      focusConfirm: false,

      preConfirm: () => {
        return {
          patientName: (document.getElementById('patientName') as HTMLInputElement).value,

          bloodGroup: (document.getElementById('bloodGroup') as HTMLInputElement).value,

          unitsNeeded: (document.getElementById('unitsNeeded') as HTMLInputElement).value,

          hospitalName: (document.getElementById('hospitalName') as HTMLInputElement).value,

          contactNumber: (document.getElementById('contactNumber') as HTMLInputElement).value,
        };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedRequest = {
          ...request,
          ...result.value,
        };

        this.bloodRequestService.updateRequest(request.id, updatedRequest).subscribe({
          next: () => {
            request.patientName = result.value.patientName;
            request.bloodGroup = result.value.bloodGroup;
            request.unitsNeeded = result.value.unitsNeeded;
            request.hospitalName = result.value.hospitalName;
            request.contactNumber = result.value.contactNumber;

            this.cdr.detectChanges();

            Swal.fire({
              icon: 'success',
              title: 'Updated!',
              text: 'Request updated successfully',
              timer: 2000,
              showConfirmButton: false,
            });
          },

          error: (err) => {
            console.log(err);

            Swal.fire({
              icon: 'error',
              title: 'Update Failed',
              text: 'Something went wrong',
            });
          },
        });
      }
    });
  }

  completeRequest(request: any) {
    Swal.fire({
      title: 'Mark as Completed?',
      text: 'Has the patient received blood?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, Complete',
    }).then((result) => {
      if (result.isConfirmed) {
        this.bloodRequestService.CompleteRequest(request.id).subscribe({
          next: () => {
            request.status = 'COMPLETED';

            Swal.fire({
              icon: 'success',
              title: 'Completed!',
              text: 'Request marked as completed.',
            });

            this.cdr.detectChanges();
          },

          error: (err: any) => {
            console.log(err);

            Swal.fire({
              icon: 'error',
              title: 'Failed',
              text: 'Unable to complete request.',
            });
          },
        });
      }
    });
  }
}
