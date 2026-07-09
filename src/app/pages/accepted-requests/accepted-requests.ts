import { Component, OnInit ,ChangeDetectorRef} from '@angular/core';
import { BloodRequest } from '../blood-request/blood-request';
import { BloodRequestService } from '../../services/blood-request.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CurrentUser } from '../../services/current-user';

@Component({
  selector: 'app-accepted-requests',
  imports: [FormsModule , CommonModule , RouterModule],
  templateUrl: './accepted-requests.html',
  styleUrl: './accepted-requests.css',
})
export class AcceptedRequests implements OnInit{
  requests: any[] = [];
  constructor(
    private bloodRequestService: BloodRequestService , 
    private cdr: ChangeDetectorRef,
    private currentUserService: CurrentUser
  ) {}
  ngOnInit(): void {
     const user = this.currentUserService.getCurrentUser();
     if (!user) {
       console.log('No user logged in user found');
       return;
     }
     const donorId = user.id;
     this.bloodRequestService.getAcceptedRequests(donorId).subscribe({
      next: (data: any) => {
        console.log('Accepted Requests: ', data);
        this.requests = data;
        this.cdr.detectChanges();
      },
      error:(err) => {
        console.log(err);
      }
     });
  }
}
