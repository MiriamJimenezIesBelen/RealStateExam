import { Component, inject, OnInit, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { HousingService } from '../../services/housing.service';
import { HousingLocation } from '../../housing-location.model';
import { HousingLocationComponent } from '../housing-location/housing-location';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterModule, HousingLocationComponent],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class FavoritesComponent implements OnInit {
  private favoritesService = inject(FavoritesService);
  private housingService = inject(HousingService);

  allHouses = signal<HousingLocation[]>([]);
  loading = signal(true);

  // computed: filtra en tiempo real cuando cambia el servicio
  get favorites(): HousingLocation[] {
    return this.allHouses().filter(h =>
      h.id != null && this.favoritesService.isFavorite(h.id!)
    );
  }

  get count(): number {
    return this.favoritesService.count();
  }

  ngOnInit(): void {
    this.housingService.getAllHousingLocations().subscribe(all => {
      this.allHouses.set(all);
      this.loading.set(false);
    });
  }

  removeFavorite(id: number): void {
    this.favoritesService.toggleFavorite(id);
  }
}
