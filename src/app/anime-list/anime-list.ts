import { Component } from '@angular/core';
import { Anime } from '../models/anime';
import { AnimeCard } from '../anime-card/anime-card';
import { Episode } from '../models/episode';

@Component({
  selector: 'app-anime-list',
  imports: [AnimeCard],
  templateUrl: './anime-list.html',
  styleUrl: './anime-list.css',
})
export class AnimeList {
  generateEpisodes(count: number): Episode[] {
    let episodes: Episode[] = [];

    for (let i = 1; i <= count; i++) {
      episodes.push({
        id: i,
        number: i,
        title: 'Episode ' + i,
        watched: false,
        rating: 0,
      });
    }

    return episodes;
  }
    animes: Anime[] = [
  {
    id: 1,
    title: 'Naruto',
    description: 'Príbeh mladého ninju.',
    image: '',
    totalEpisodes: 220,
    episodes: this.generateEpisodes(220)
  },
  {
    id: 2,
    title: 'Death Note',
    description: 'Tajomný zápisník smrti.',
    image: '',
    totalEpisodes: 37,
    episodes: this.generateEpisodes(37)
  },
  {
    id: 3,
    title: 'Attack on Titan',
    description: 'Boj ľudstva proti titánom.',
    image: '',
    totalEpisodes: 89,
    episodes: this.generateEpisodes(89)
  }
];
}