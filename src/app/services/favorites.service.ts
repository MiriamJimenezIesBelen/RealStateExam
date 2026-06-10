import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  // Nombre con el q se guarda en localStorage
  private readonly STORAGE_KEY = 'housing-favorites';

  // Guarda los ids de las casas favoritas
  private favoriteIds = signal<Set<number>>(this.loadFromStorage());


  // Computed: se recalcula solo cuando favoriteIds cambia
  count = computed(() => this.favoriteIds().size);


  isFavorite(id: number): boolean {
    return this.favoriteIds().has(id);
  }

  //Recibe un ID y devuelve true o false según si está en el Set favoriteIds()
  toggleFavorite(id: number): void {
    const current = new Set(this.favoriteIds());
    if (current.has(id)) {
      current.delete(id);
    } else {
      current.add(id);
    }
    this.favoriteIds.set(current);
    this.saveToStorage(current);
  }

  private loadFromStorage(): Set<number> {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  }

  // Lo convierte en texto
  private saveToStorage(ids: Set<number>): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify([...ids]));
  }
}
