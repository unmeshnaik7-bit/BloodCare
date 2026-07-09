import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BloodRequest } from '../blood-request/blood-request';
import { BloodRequestService } from '../../services/blood-request.service';
import { CommonModule } from '@angular/common';
import { CurrentUser } from '../../services/current-user';

@Component({
  selector: 'app-matching-requests',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './matching-requests.html',
  styleUrl: './matching-requests.css',
})
export class MatchingRequests implements OnInit {
  requests: any[] = [];
  constructor(private bloodRequestSerivce: BloodRequestService ,
     private cdr:ChangeDetectorRef,
     private currentUserService: CurrentUser
    ) {}
  ngOnInit(): void {
    const user = this.currentUserService.getCurrentUser();
    const donorId = user.id;
    console.log('DONOR ID =', donorId);
    if (!user) {
      console.log('No user logged in user found');
      return;
    }

    this.bloodRequestSerivce.getMatchingRequest(donorId).subscribe({
      next: (data: any) => {
        console.log('Matching Request: ', data);
        this.requests = data;
          this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  acceptRequets(requestId: number) {
    const user = this.currentUserService.getCurrentUser();
    if (!user) {
      console.log('No user logged in user found');
      return;
    }
    const donorId = user.id;
    this.bloodRequestSerivce.acceptRequest(requestId , donorId).subscribe({
      next: () => {
        const request = this.requests.find((r) => r.id === requestId);

        if (request) {
          request.status = 'ACCEPTED';
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
