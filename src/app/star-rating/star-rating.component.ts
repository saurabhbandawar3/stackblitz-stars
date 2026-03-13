import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.css'],
})
export class StarRatingComponent implements OnInit {
  @Input() maxStars = 5;
  @Input() rating = 0;
  @Input() readonly = false;

  @Output() ratingChange = new EventEmitter<number>();

  stars: number[] = [];

  ngOnInit(): void {
    for (let i = 1; i <= this.maxStars; i++) {
      this.stars.push(i);
    }
  }

  setRating(value: number): void {
    if (this.readonly) return;
    this.rating = value;
    this.ratingChange.emit(this.rating);
  }
}
