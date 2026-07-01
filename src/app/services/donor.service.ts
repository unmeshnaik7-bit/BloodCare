import { HttpClient } from '@angular/common/http';
import id from '@angular/common/locales/extra/id';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DonorService {
  private apiUrl = 'http://localhost:8080/donor';


  
 //LOGIN FUNCTION
  login(data: any) {
    return this.http.post('http://localhost:8080/donor/login', data);
  }

  constructor(private http: HttpClient) {}
  registerDonor(donor: any) {
    return this.http.post(`${this.apiUrl}/register`, donor);
  }


  // DONOR DASHBOARD
  getDonorById(id: number) {
    return this.http.get(`http://localhost:8080/donor/${id}`);
  };


  //Find Donor
  searchDonor(bloodGroup:string){
    return this.http.get(
      `http://localhost:8080/donor/search/${bloodGroup}`
    );
  }

  //Update Donor
  updateProfile(id: number, donordata: any){
    return this.http.patch(
      `http://localhost:8080/donor/update/${id}`, donordata
      ); 
  }


  //upload profile picture

  uploadProfileImage(donorId: number, file: File) {
    const formData = new FormData();
    formData.append('file',file);

    return this.http.post(
      `${this.apiUrl}/upload-profile/${donorId}`,
      formData,
      {
        responseType: 'text'
      }
    );
  }





}

