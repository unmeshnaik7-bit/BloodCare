import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";

@Injectable({
    providedIn: 'root'
})
export class NotificationService{
    private apiUrl = 'http://localhost:8080/notification';
     cachedNotifications: any[] = [];

    constructor( private http: HttpClient) {}
//GET
    getNotifications(donorId: number) {
        return this.http.get(
            `${this.apiUrl}/${donorId}`
        );
    }
//DELETE
    deleteNotification(id: number) {
        return this.http.delete(
            `${this.apiUrl}/${id}`
        );
    }


    //MARK AS READ

    markAsRead(id: number) {
        return this.http.put(
            `${this.apiUrl}/read/${id}`,
            {},
            
        );
    }


}