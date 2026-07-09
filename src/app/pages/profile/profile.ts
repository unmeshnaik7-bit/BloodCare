import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

// Service Layers
import { DonorService } from '../../services/donor.service';
import { BloodRequestService } from '../../services/blood-request.service';
import { NotificationService } from '../../services/notification.service';
import { CurrentUser } from '../../services/current-user';
import { LoadingService } from '../../services/loading';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
})
export class ProfileComponent implements OnInit {
  // Donor Core Object
  donor: any = {
    id: null,
    name: '',
    email: '',
    phone: '',
    age: null,
    weight: null,
    city: '',
    bloodGroup: '',
    available: false,
    profileImage: '',
    date_of_birth: '',
    lastDonationDate: '',
  };

  // Image Upload Tracking Properties
  selectedFile!: File;

  // Live Dashboard Metric Counters
  totalRequests: number = 0;
  pendingRequests: number = 0;
  acceptedRequests: number = 0;
  completedRequests: number = 0;

  // Active Broadcaster Arrays
  notifications: any[] = [];

  constructor(
    private donorService: DonorService,
    private bloodRequestService: BloodRequestService,
    private notificationService: NotificationService,
    private curentUserService: CurrentUser, // Keeping exact variable name spelling from your source code
    private loadingService: LoadingService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.curentUserService.getCurrentUser();
    if (!user) {
      console.warn('Identity Core Exception: No logged-in user structure found.');
      this.router.navigate(['/login']);
      return;
    }

    // Set initial user details immediately
    this.donor = user;
    const donorId = Number(user.id);
    
    this.loadingService.show();

    // 1. Fetch Fresh & Complete Profile Details from DB
    this.donorService.getDonorById(donorId).subscribe({
      next: (profilePayload) => {
        if (profilePayload) {
          this.donor = profilePayload;
        }
        this.loadingService.hide();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Profile Retrieval Error:', err);
        this.loadingService.hide();
      }
    });

    // 2. Fetch Dashboard Analytics Statistics Matrix
    this.bloodRequestService.getDashboardStats(donorId).subscribe({
      next: (statsPayload: any) => {
        console.log('Analytics Handshake Confirmed:', statsPayload);
        if (statsPayload) {
          this.totalRequests = statsPayload.total ?? 0;
          this.pendingRequests = statsPayload.pending ?? 0;
          this.acceptedRequests = statsPayload.accepted ?? 0;
          this.completedRequests = statsPayload.completed ?? 0;
        }
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Metrics Retrieval Error:', err);
      }
    });

    // 3. Fetch Active System Alert Notifications
    this.notificationService.getNotifications(donorId).subscribe({
      next: (notificationsPayload: any) => {
        console.log('Active System Alerts Updated:', notificationsPayload);
        this.notifications = notificationsPayload || [];
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Alerts Pipeline Exception:', err);
      }
    });
  }

  /**
   * Captures chosen image file stream from client browser filesystem input.
   */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  /**
   * Pushes selected avatar binary payload to backend file server via microservice.
   */
  uploadImage(): void {
    if (!this.selectedFile) {
      Swal.fire('Error', 'Please select an image.', 'error');
      return;
    }

    const user = this.curentUserService.getCurrentUser();
    if (!user) {
      Swal.fire('Error', 'No user logged in.', 'error');
      return;
    }
    
    const donorId = user.id;
    this.loadingService.show();

    this.donorService.uploadProfileImage(donorId, this.selectedFile).subscribe({
      next: () => {
        // Re-read back from DB to synchronize state cache pipelines
        this.donorService.getDonorById(donorId).subscribe({
          next: (updatedDonor: any) => {
            this.donor = updatedDonor;
            this.curentUserService.setCurrentUser(updatedDonor);
            this.loadingService.hide();
            Swal.fire('Success', 'Profile uploaded successfully.', 'success');
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error(err);
            this.loadingService.hide();
          }
        });
      },
      error: (err) => {
        console.error(err);
        this.loadingService.hide();
        Swal.fire('Error', 'Image upload failed.', 'error');
      },
    });
  }

  /**
   * Generates dynamic endpoints for active profile image renders.
   */
  getProfileImage(): string {
    if (this.donor && this.donor.profileImage) {
      return `http://localhost:8080/uploads/profile/${this.donor.profileImage}`;
    }
    return `http://cdn-icons-png.flaticon.com/512/149/149071.png`;
  }

  /**
   * Submits the updated text parameters back to core relational data structures.
   */
  updateProfile(): void {
    if (!this.donor || !this.donor.id) {
      Swal.fire('Error', 'Cannot update an unidentifiable donor profile state.', 'error');
      return;
    }

    const updatedData = {
      name: this.donor.name,
      city: this.donor.city,
      phone: this.donor.phone,
      email: this.donor.email,
      age: this.donor.age,
      weight: this.donor.weight,
      dob: this.donor.dob,

    };

    this.loadingService.show();
    this.donorService.updateProfile(this.donor.id, updatedData).subscribe({
      next: () => {
        this.donorService.getDonorById(this.donor.id).subscribe({
          next: (refreshedDonor: any) => {
            this.donor = refreshedDonor;
            this.curentUserService.setCurrentUser(refreshedDonor);
            this.loadingService.hide();
            Swal.fire('Success', 'Profile updated and synchronized successfully!', 'success');
            this.cdr.detectChanges();
          },
          error: (refreshError) => {
            console.error(refreshError);
            this.loadingService.hide();
            Swal.fire('Warning', 'Profile saved, but UI sync failed.', 'warning');
          }
        });
      },
      error: (updateError) => {
        console.error(updateError);
        this.loadingService.hide();
        Swal.fire('Error', 'Server processing exception. Profile update failed.', 'error');
      }
    });
  }

  /**
   * Deletes a system alert notification and updates local rendering pipelines.
   */
  deleteNotification(id: number): void {
    if (!id) return;

    this.notificationService.deleteNotification(id).subscribe({
      next: (response) => {
        console.log('Notification deletion acknowledged by network:', response);
        this.notifications = this.notifications.filter((notification) => notification.id !== id);
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Notification cleanup action failed:', err);
      }
    });
  }

  /**
   * Flushes operational credentials from local cache storage and returns to login.
   */
  logout(): void {
    this.curentUserService.clearCurrentUser();
    Swal.fire({
      title: 'Logged Out',
      text: 'Logged out successfully.',
      icon: 'success',
      timer: 1500,
      showConfirmButton: false
    }).then(() => {
      this.router.navigate(['/login']);
    });
  }
}