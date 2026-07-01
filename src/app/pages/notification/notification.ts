import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';
import { BloodRequestService } from '../../services/blood-request.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.html',
  styleUrls: ['./notification.css'],
})
export class NotificationComponent implements OnInit {
  notifications: any[] = [];
 


  constructor(
    private notificationService: NotificationService,
    private bloodRequestService: BloodRequestService,
    private cdr: ChangeDetectorRef

  ) {}

  ngOnInit(): void {
  
    const donorId = Number(localStorage.getItem('donorId'));

    // this.notifications = this.notificationService.cachedNotifications || [];

    this.notificationService.getNotifications(donorId).subscribe({
      next: (data: any) => {
      
        console.log(data);
        this.notifications = data;
        this.cdr.detectChanges();
        console.log(this.notifications);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }





  markAsRead(notification: any) {
    if (notification.isRead) {
      return;
    }

    this.notificationService.markAsRead(notification.id).subscribe({
      next: () => {
        notification.isRead = true;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  //   deleteNotification(id: number) {
  //   this.notificationService
  //     .deleteNotification(id)
  //     .subscribe({
  //       next: () => {

  //         this.notifications =
  //           this.notifications.filter(
  //             notification => notification.id !== id
  //           );
  //       },
  //       error: (err) => {
  //         console.error(err);
  //       }
  //     });
  // }
}
