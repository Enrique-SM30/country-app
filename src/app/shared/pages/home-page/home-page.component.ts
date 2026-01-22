import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  standalone: true,
  templateUrl: './home-page.component.html'
})
export class HomePageComponent { }
