import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService, DashboardStats } from '../../services/admin';
import { AuthService } from '../../services/auth';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Rsvp } from '../../services/admin';

@Component({
  imports: [DatePipe, FormsModule],
  selector: 'app-admin-dashboard',
  styleUrl: './admin-dashboard.css',
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard implements OnInit {

  private adminService = inject(AdminService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  stats: DashboardStats = {
    totalResponses: 0,
    attending: 0,
    notAttending: 0,
    totalGuests: 0
  };

  rsvps: Rsvp[] = [];
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = false;
    this.errorMessage = '';

    this.adminService.getDashboardStats().subscribe({
      next: (response) => {
        this.loading = false;
        this.stats = response.data;
         this.cdr.markForCheck();
        this.loadRsvps();
      },
      error: (error) => {
        this.loading = false;

        if (error.status === 401 || error.status === 403) {
          this.logout();
          return;
        }

        this.errorMessage = 'Unable to load dashboard statistics.';
      }
    });
  }

  loadRsvps(): void {
    this.loading = true;

    this.adminService.getAllRsvps().subscribe({
      next: (response) => {
        this.rsvps = response.data;
         this.cdr.markForCheck();
        console.log(this.rsvps);

        this.loading = false;
      },
      error: (error) => {
        this.loading = false;

        if (error.status === 401 || error.status === 403) {
          this.logout();
          return;
        }

        this.errorMessage = 'Unable to load RSVP list.';
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }
  searchText = '';
  attendanceFilter = 'all';

  get filteredRsvps(): any[] {
    return this.rsvps.filter(rsvp => {
      const matchesSearch =
        rsvp.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        rsvp.phone.includes(this.searchText);

      const matchesAttendance =
        this.attendanceFilter === 'all' ||
        rsvp.attendance === this.attendanceFilter;

      return matchesSearch && matchesAttendance;
    });
  }

  deleteRsvp(id: string): void {
    const confirmed = confirm('Are you sure you want to delete this RSVP?');

    if (!confirmed) return;

    this.adminService.deleteRsvp(id).subscribe({
      next: () => {
        this.loadDashboard();
      },
      error: (error) => {
        console.error('Delete failed:', error);
        this.errorMessage = 'Unable to delete RSVP.';
      }
    });
  }
}
