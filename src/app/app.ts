import { Component } from '@angular/core';
import { AnimeList } from './anime-list/anime-list';

@Component({
  selector: 'app-root',
  imports: [AnimeList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}