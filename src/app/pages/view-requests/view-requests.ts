import { Component, OnInit  , ChangeDetectorRef} from '@angular/core';
import { BloodRequestService } from '../../services/blood-request.service';
import  { Router } from '@angular/router';

@Component({
  selector: 'app-view-requests',
  standalone: true,
  templateUrl: './view-requests.html',
  styleUrl: './view-requests.css'
})
export class ViewRequests implements OnInit {

  requests: any[] = [];

  constructor(
    private bloodRequestService: BloodRequestService,
  private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {

    this.bloodRequestService
      .getAllRequests()
      .subscribe((data: any) => {

        this.requests = data;
          this.cdr.detectChanges();

      });

  }

}