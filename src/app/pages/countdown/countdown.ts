import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-countdown',
  styleUrl: './countdown.css',
  templateUrl: './countdown.html',
})
export class Countdown implements OnInit, OnDestroy{

  private timer: ReturnType<typeof setInterval> | undefined;

  days = signal(0);
  hours = signal(0);
  minutes = signal(0);
  seconds = signal(0);

  private weddingDate = new Date(2027, 1, 27, 19, 0, 0).getTime();

  ngOnInit(): void {
    this.updateCountdown();

    this.timer = setInterval(() => {
      this.updateCountdown();
    }, 1000);
  }

  updateCountdown(): void {

    const difference = this.weddingDate - Date.now();

    if (difference <= 0) {
      this.days.set(0);
      this.hours.set(0);
      this.minutes.set(0);
      this.seconds.set(0);
      return;
    }

    this.days.set(Math.floor(difference / (1000 * 60 * 60 * 24)));

    this.hours.set(
      Math.floor((difference / (1000 * 60 * 60)) % 24)
    );

    this.minutes.set(
      Math.floor((difference / (1000 * 60)) % 60)
    );

    this.seconds.set(
      Math.floor((difference / 1000) % 60)
    );
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
}