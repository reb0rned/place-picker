import { DestroyRef, Injectable, inject, signal } from '@angular/core';

import { Place } from './place.model';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs';
import { ErrorService } from '../shared/error.service';

@Injectable({
  providedIn: 'root',
})
export class PlacesService {
  private httpClient = inject(HttpClient)
  private errorService = inject(ErrorService )
  private destroyRef = inject(DestroyRef)
  private places = signal<Place[]>([])
  private userPlaces = signal<Place[]>([])

  loadedPlaces = this.places.asReadonly();
  loadedUserPlaces = this.userPlaces.asReadonly();
  isFetching = signal<boolean | undefined>(undefined)
  errorMsg = signal<string | undefined>(undefined)

  loadAvailablePlaces() {
    this.isFetching.set(true)
    const sub = this.httpClient
      .get<{ places: Place[] }>('http://localhost:3000/places')
      .pipe(
        map(resData => resData.places)
      )
      .subscribe({
        next: (places) => this.places.set(places),
        complete: () => this.isFetching.set(false),
        error: (error) => this.errorMsg.set(error.error.message)
      })

    this.destroyRef.onDestroy(() => {
      sub.unsubscribe()
    })
  }

  loadUserPlaces() {
    this.isFetching.set(true)
    const sub = this.httpClient.get<{ places: Place[] }>('http://localhost:3000/user-places')
      .pipe(
        tap({
          next: (userPlaces) => this.userPlaces.set(userPlaces.places)
        })
      )
      .subscribe({
        complete: () => this.isFetching.set(false),
        error: (error) => {
          this.errorService.showError(error.error.message)
          this.errorMsg.set(error.error.message)
        }
      })

      this.destroyRef.onDestroy(() => {
        sub.unsubscribe()
      })
  }

  addPlaceToUserPlaces(place: Place) {
    const prevPlaces = this.userPlaces()

    if (!prevPlaces.some(p => p.id === place.id)) {
      this.userPlaces.set([...prevPlaces, place])
    }

    const sub = this.httpClient.put<{userPlaces : Place[]}>('http://localhost:3000/user-places', {
      placeId: place.id
    })
    .subscribe({
      error: (error) => {
        this.userPlaces.set(prevPlaces)
        this.errorService.showError(error.error.message)
        this.errorMsg.set(error.error.message)
      }
    })

    this.destroyRef.onDestroy(() => {
      sub.unsubscribe()
    })
  }

  removeUserPlace(place: Place) {
    const prevPlaces = this.userPlaces
    this.userPlaces.update(places => places.filter(el => el.id !== place.id))
    this.httpClient.delete(`http://localhost:3000/user-places/${place.id}`)
      .subscribe({
        error: (error) => {
          this.errorService.showError(error.error.message)
          this.errorMsg.set(error.error.message)
          this.userPlaces.set(prevPlaces())
        }
      })
  }
}
