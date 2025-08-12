import { Component, DestroyRef, OnInit, inject, output, signal } from '@angular/core';

import { Place } from '../place.model';
import { PlacesComponent } from '../places.component';
import { PlacesContainerComponent } from '../places-container/places-container.component';
import { PlacesService } from '../places.service';

@Component({
  selector: 'app-available-places',
  standalone: true,
  templateUrl: './available-places.component.html',
  styleUrl: './available-places.component.css',
  imports: [PlacesComponent, PlacesContainerComponent],
})
export class AvailablePlacesComponent implements OnInit {
  placesService = inject(PlacesService)
  places = this.placesService.loadedPlaces
  isFetching = this.placesService.isFetching
  errorMsg = this.placesService.errorMsg

  ngOnInit(): void {
    this.placesService.loadAvailablePlaces()
  }

  onSelectPlace(selectedPlace: Place) {
    return this.placesService.addPlaceToUserPlaces(selectedPlace)
  }
}
