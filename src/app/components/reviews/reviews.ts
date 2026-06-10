import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Review } from '../../housing-location.model';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css'
})
export class ReviewsComponent {
  @Input() reviews: Review[] = [];

  stars = [1, 2, 3, 4, 5];

  get sorted(): Review[] {
    return [...this.reviews].sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  get average(): number {
    if (!this.reviews.length) return 0;
    const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / this.reviews.length) * 10) / 10;
  }

  get total(): number {
    return this.reviews.length;
  }

  getStarClass(star: number, rating: number): string {
    return star <= rating ? 'star filled' : 'star';
  }

  getAverageStarClass(star: number): string {
    return star <= Math.round(this.average) ? 'star filled' : 'star';
  }
}
