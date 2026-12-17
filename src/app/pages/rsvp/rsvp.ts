import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RsvpService, Rsvp as RsvpData } from '../../services/rsvp';

@Component({
  imports: [FormsModule],
  selector: 'app-rsvp',
  styleUrl: './rsvp.css',
  templateUrl: './rsvp.html',
})

export class Rsvp {

  private rsvpService = inject(RsvpService);

  guest: RsvpData = {
    name: '',
    phone: '',
    attendance: 'yes',
    guests: 1,
    message: ''
  };

  shareLocation = false;
  submitted = false;
  loading = false;
  errorMessage = '';

  submitRsvp() {
    if (this.loading) return;

    this.loading = true;
    this.errorMessage = '';

    if (this.shareLocation) {
      if (!navigator.geolocation) {
        this.submitData();
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.guest.location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
          };

          this.submitData();
        },
        () => {
          // GPS unavailable or permission denied.
          // Continue without GPS coordinates.
          this.submitData();
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );

    } else {
      this.submitData();
    }
  }

  private submitData() {
    if (this.loading) return;

  this.loading = true;
  this.errorMessage = '';

  if (!navigator.geolocation) {
    this.loading = false;
    this.errorMessage = 'Your browser does not support GPS location.';
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      this.guest.location = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy
      };

      this.submitData();
    },

    (error) => {
      this.loading = false;

      switch (error.code) {
        case error.PERMISSION_DENIED:
          this.errorMessage =
            'Please allow location permission to submit your RSVP.';
          break;

        case error.POSITION_UNAVAILABLE:
          this.errorMessage =
            'Your location is unavailable. Please enable GPS and try again.';
          break;

        case error.TIMEOUT:
          this.errorMessage =
            'Location request timed out. Please try again.';
          break;

        default:
          this.errorMessage = 'Unable to access your location.';
      }
    },

    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    }
  );
  }
}
