import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-breeds',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './breeds.html',
  styleUrl: './breeds.css'
})
export class Breeds {}