import { Service } from '@angular/core';


import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Rsvp {
    name: string;
    phone: string;
    attendance: 'yes' | 'no';
    guests: number;
    message: string;
    location?: {
        latitude: number;
        longitude: number;
        accuracy: number;
    };
}


@Injectable({
    providedIn: 'root'
})
export class RsvpService {

    private http = inject(HttpClient);

    private apiUrl = 'http://localhost:5000/api/rsvp';

    submitRsvp(data: Rsvp) {
        return this.http.post(this.apiUrl, data);
    }
}
