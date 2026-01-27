import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { Location } from '@angular/common'

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [],
  templateUrl: './not-found.component.html',
})
export class NotFoundComponent {
  location = inject(Location);

  goBack() {
    this.location.back();
  }
}
