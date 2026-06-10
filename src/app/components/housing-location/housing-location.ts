import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HousingLocation } from '../../housing-location.model';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-housing-location',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './housing-location.html',
  styleUrl: './housing-location.css'
})
export class HousingLocationComponent {
  @Input() housingLocation!: HousingLocation;

  private favoritesService = inject(FavoritesService);

  get isFavorite(): boolean {
    return this.housingLocation?.id != null
      ? this.favoritesService.isFavorite(this.housingLocation.id)
      : false;
  }

  toggleFavorite(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.housingLocation?.id != null) {
      this.favoritesService.toggleFavorite(this.housingLocation.id);
    }
  }
}
