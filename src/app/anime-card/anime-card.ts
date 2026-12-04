import { Component, input } from '@angular/core';
import { Anime } from '../models/anime';
import { EpisodeList } from '../episode-list/episode-list';

@Component({
  selector: 'app-anime-card',
  imports: [EpisodeList],
  templateUrl: './anime-card.html',
  styleUrl: './anime-card.css',
})
export class AnimeCard {
  anime = input.required<Anime>();

  watchedEpisodes(): number {
    return this.anime().episodes.filter((episode) => episode.watched).length;
  }

  progress(): number {
    return (this.watchedEpisodes() / this.anime().totalEpisodes) * 100;
  }
}
