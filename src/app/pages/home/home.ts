import { Component } from '@angular/core';
import { Countdown } from '../countdown/countdown';
import { Events } from '../events/events';
import { Venue } from '../venue/venue';
import { Rsvp } from '../rsvp/rsvp';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [Countdown, Events,Venue,Rsvp,RouterLink,RouterOutlet ],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
  standalone:true
})
export class Home {}
