import { Component, inject } from '@angular/core';
import { Anime } from '../models/anime';
import { AnimeCard } from '../anime-card/anime-card';
import { AnimeService } from '../services/anime.service';

@Component({
  selector: 'app-anime-list',
  imports: [AnimeCard],
  templateUrl: './anime-list.html',
  styleUrl: './anime-list.css'
})
export class AnimeList {

  animeService = inject(AnimeService);

  animes = this.animeService.animes;

}