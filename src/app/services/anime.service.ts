import { Injectable, signal } from '@angular/core';
import { Anime } from '../models/anime';
import { Episode } from '../models/episode';

@Injectable({
  providedIn: 'root',
})
export class AnimeService {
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

  private animesState = signal<Anime[]>([
    {
      id: 1,
      title: 'Naruto',
      description: 'Príbeh mladého ninju.',
      image: '',
      totalEpisodes: 220,
      episodes: this.generateEpisodes(220),
    },
    {
      id: 2,
      title: 'Death Note',
      description: 'Tajomný zápisník smrti.',
      image: '',
      totalEpisodes: 37,
      episodes: this.generateEpisodes(37),
    },
    {
      id: 3,
      title: 'Attack on Titan',
      description: 'Boj ľudstva proti titánom.',
      image: '',
      totalEpisodes: 89,
      episodes: this.generateEpisodes(89),
    },
  ]);

  readonly animes = this.animesState.asReadonly();

  updateEpisode(animeId: number, episode: Episode): void {
    this.animesState.update((animes) =>
      animes.map((anime) =>
        anime.id === animeId
          ? {
              ...anime,
              episodes: anime.episodes.map((e) => (e.id === episode.id ? episode : e)),
            }
          : anime,
      ),
    );
  }
}
