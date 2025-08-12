import { Component, OnInit, inject } from '@angular/core';

import { PlacesContainerComponent } from '../places-container/places-container.component';
import { PlacesComponent } from '../places.component';
import { PlacesService } from '../places.service';
import { Place } from '../place.model';


@Component({
  selector: 'app-user-places',
  standalone: true,
  templateUrl: './user-places.component.html',
  styleUrl: './user-places.component.css',
  imports: [PlacesContainerComponent, PlacesComponent],
})
export class UserPlacesComponent implements OnInit {
  placesservice = inject(PlacesService)
  userPlaces = this.placesservice.loadedUserPlaces
  errorMsg = this.placesservice.errorMsg
  isFetching = this.placesservice.isFetching

  ngOnInit(): void {
    this.placesservice.loadUserPlaces()
  }

  onDeletePlace(place: Place) {
    this.placesservice.removeUserPlace(place)
  }
}
