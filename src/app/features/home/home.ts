import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.scss', './home.mobile.scss'],
  standalone: true,
})
export class Home {}
