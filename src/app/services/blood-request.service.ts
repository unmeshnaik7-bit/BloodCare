import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BloodRequestService {
  private apiUrl = 'http://localhost:8080/bloodrequest';

  constructor(private http: HttpClient) {}

  createRequest(request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, request);
  }

  //DONOR ALL  REQUEST

  getMyRequest(donorId: number) {
    return this.http.get(`${this.apiUrl}/donor/${donorId}`);
  }

  getAllRequests() {
    return this.http.get(`${this.apiUrl}/all`);
  }

  //DELETE REQUEST

  deleteRequest(id: number) {
    return this.http.delete(`${this.apiUrl}/delete/${id}`, { responseType: 'text' });
  }

  updateRequest(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/update/${id}`, data);
  }

  getMatchingRequest(donorId: number) {
    return this.http.get(`${this.apiUrl}/matching/${donorId}`);
  }

  //ACCEPTED REQUEST

  getAcceptedRequests(donorId: number) {
    return this.http.get(`${this.apiUrl}/accepted/${donorId}`);
  }

  acceptRequest(requestId: number, donorId: number) {
    return this.http.put(`${this.apiUrl}/accept/${requestId}/${donorId}`, {});
  }


  
  CompleteRequest(requestId: number) {
    return this.http.put(`${this.apiUrl}/complete/${requestId}`, {});
  }

  //DASHBORAD STATICSTIC

  getDashboardStats(donorId: number) {
    return this.http.get(`${this.apiUrl}/dashboard/${donorId}`);
  }
}
