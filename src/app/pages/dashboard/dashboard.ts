import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DonorService } from '../../services/donor.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BloodRequest } from '../blood-request/blood-request';
import { BloodRequestService } from '../../services/blood-request.service';
import { NotificationService } from '../../services/notification.service';
import { CurrentUser } from '../../services/current-user';
import { LoadingService } from '../../services/loading';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  donor: any = {};
  totalRequests: number = 0;
  pendingRequests: number = 0;
  acceptedRequests: number = 0;
  completedRequests: number = 0;
  notifications: any[] = [];

  constructor(
    private donorService: DonorService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private bloodrequestService: BloodRequestService,
    private notificationService: NotificationService,
    private currentUserService: CurrentUser,
    private loadingService: LoadingService
  ) {}
  //LOGIN
  ngOnInit(): void {
    const user = this.currentUserService.getCurrentUser();
    if (!user) {
      console.log('No user logged in user found');
      return;
    }
    const donorId = user.id;
    this.loadingService.show();
    this.donorService.getDonorById(Number(donorId)).subscribe({
      next: (data) => {
        this.donor = data;
        this.loadingService.hide();
        this.cdr.detectChanges();
      },

      error: (err) => {
        console.log(err);
        this.loadingService.hide();
      },
    });

    //NOTIFICATION SYSTEM

    this.notificationService.getNotifications(Number(donorId)).subscribe({
      next: (data: any) => {
        console.log('Notification = ', data);

        this.notifications = data;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.log(err);
      },
    });

    //DASHBOARD STATIC

    this.bloodrequestService.getDashboardStats(Number(donorId)).subscribe({
      next: (data: any) => {
        console.log('Dashborad Data = ', data);
        this.totalRequests = data.total;
        this.pendingRequests = data.pending;
        this.acceptedRequests = data.accepted;
        this.completedRequests = data.completed;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.log(err);
      },
    });
  }

  // DELETE NOTIFICATION

  deleteNotification(id: number) {
    this.notificationService.deleteNotification(id).subscribe({
      next: (response) => {
        console.log('Delete Response=', response);

        this.notifications = this.notifications.filter((notification) => notification.id !== id);
      },
      error: (err: any) => {
        console.log('DELETE ERROR =', err);
        console.log(err);
      },
    });
  }

  //LOGOUT

  logout() {
    this.currentUserService.clearCurrentUser();
    alert('Logged out successfully');
    this.router.navigate(['/login']);
  }

  //update profile
  updateProfile() {
    const updatedData = {
      name: this.donor.name,
      city: this.donor.city,
      phone: this.donor.phone,
      email: this.donor.email,
      age: this.donor.age,
      weight: this.donor.weight,
    };

    this.donorService.updateProfile(this.donor.id, updatedData).subscribe({
      next: () => {
        this.donorService.getDonorById(this.donor.id).subscribe({
          next: (updatedDonor: any) => {
            this.donor = updatedDonor;
            this.currentUserService.setCurrentUser(updatedDonor);
            alert('Profile updated Successfully');
      
          },
          error: (err) => {
            console.error(err);22
            alert('Profile refreshed failed');
          },
        });
      },
      error: (error) => {
        console.error(error);
        alert('Update Failed');
      },
    });
  }
}
