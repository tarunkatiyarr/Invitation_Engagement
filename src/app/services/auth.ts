import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginResponse {
    success: boolean;
    message: string;
    token: string;
    admin: {
        id: string;
        email: string;
        role: string;
    };
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private http = inject(HttpClient);

    private apiUrl = 'http://localhost:5000/api/auth';

    login(data: { email: string; password: string }): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(
            `${this.apiUrl}/login`,
            data
        );
    }

    saveToken(token: string): void {
        sessionStorage.setItem('adminToken', token);
    }

    getToken(): string | null {
        return sessionStorage.getItem('adminToken');
    }

    isLoggedIn(): boolean {
        return !!this.getToken();
    }

    logout(): void {
        sessionStorage.removeItem('adminToken');
    }
}