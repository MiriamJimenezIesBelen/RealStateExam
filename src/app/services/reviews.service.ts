import { Injectable } from '@angular/core';
import { Review } from '../review.model';

@Injectable({ providedIn: 'root' })
export class ReviewsService {
  private readonly STORAGE_KEY = 'housing-reviews';

  getReviews(houseId: number): Review[] {
    const all = this.loadAll();
    return all.filter(r => r.houseId === houseId);
  }

  addReview(review: Omit<Review, 'id' | 'date'>): void {
    const all = this.loadAll();
    const newReview: Review = {
      ...review,
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString('es-ES')
    };
    all.push(newReview);
    this.saveAll(all);
  }

  getAverageRating(houseId: number): number {
    const reviews = this.getReviews(houseId);
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }

  private loadAll(): Review[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveAll(reviews: Review[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(reviews));
  }
}
