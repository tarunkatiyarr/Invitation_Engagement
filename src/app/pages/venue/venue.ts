import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-venue',
  styleUrl: './venue.css',
  templateUrl: './venue.html',
})
export class Venue {
  venueName = 'Wedding Venue';
  address = 'Add your complete wedding venue address';
  city = 'Farrukhabad, Uttar Pradesh';

  // Replace this with the actual Google Maps location link.
  mapUrl = 'https://www.google.com/maps';
}
