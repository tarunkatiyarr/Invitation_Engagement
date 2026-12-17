import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-events',
  styleUrl: './events.css',
  templateUrl: './events.html',
})
export class Events {
  weddingEvents = [
    {
      title: 'Haldi Ceremony',
      date: '26 February 2027',
      time: '10:00 AM onwards',
      venue: 'Wedding Venue',
      description: 'A beautiful celebration filled with love, laughter and the colours of turmeric.',
      icon: '🌼'
    },
    {
      title: 'Mehndi Ceremony',
      date: '26 February 2027',
      time: '4:00 PM onwards',
      venue: 'Wedding Venue',
      description: 'An evening of music, colours and beautiful mehndi designs.',
      icon: '🌿'
    },
    {
      title: 'Wedding Ceremony',
      date: '27 February 2027',
      time: '6:00 PM onwards',
      venue: 'Wedding Venue',
      description: 'Together with our families, we invite you to celebrate our forever.',
      icon: '💍'
    },
    {
      title: 'Reception',
      date: '28 February 2027',
      time: '7:00 PM onwards',
      venue: 'Wedding Venue',
      description: 'Join us for an evening of celebration, dinner and blessings.',
      icon: '✨'
    }
  ];

}
