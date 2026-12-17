import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardStats {
    totalResponses: number;
    attending: number;
    notAttending: number;
    totalGuests: number;
}

export interface Rsvp {
    _id: string;
    name: string;
    phone: string;
    attendance: 'yes' | 'no';
    guests: number;
    message?: string;
    createdAt: string;
}

@Injectable({
    providedIn: 'root'
})
export class AdminService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:5000/api/admin';

    private getHeaders(): HttpHeaders {
        const token = sessionStorage.getItem('adminToken');

        return new HttpHeaders({
            Authorization: `Bearer ${token}`
        });
    }

    deleteRsvp(id: string) {
        return this.http.delete(
            `${this.apiUrl}/rsvps/${id}`,
            { headers: this.getHeaders() }
        );
    }

    getDashboardStats(): Observable<{
        success: boolean;
        data: DashboardStats;
    }> {
        return this.http.get<{
            success: boolean;
            data: DashboardStats;
        }>(`${this.apiUrl}/stats`, {
            headers: this.getHeaders()
        });
    }

    getAllRsvps(): Observable<{
        success: boolean;
        data: Rsvp[];
        count: number;
    }> {
        return this.http.get<{
            success: boolean;
            data: Rsvp[];
            count: number;

        }>(`${this.apiUrl}/rsvps`, {
            headers: this.getHeaders()
        });
    }
}