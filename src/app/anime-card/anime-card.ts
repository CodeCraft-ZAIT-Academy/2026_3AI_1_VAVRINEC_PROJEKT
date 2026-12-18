import { Component, input, inject, computed } from '@angular/core';
import { Anime } from '../models/anime';
import { EpisodeList } from '../episode-list/episode-list';
import { AnimeService } from '../services/anime.service';
import { Episode } from '../models/episode';

@Component({
  selector: 'app-anime-card',
  imports: [EpisodeList],
  templateUrl: './anime-card.html',
  styleUrl: './anime-card.css',
})
export class AnimeCard {
  anime = input.required<Anime>();

  watchedEpisodes = computed(() =>
  this.anime().episodes.filter(e => e.watched).length
);

progress = computed(() =>
  this.anime().totalEpisodes > 0
    ? (this.watchedEpisodes() / this.anime().totalEpisodes) * 100
    : 0
);
  animeService = inject(AnimeService);

  updateEpisode(episode: Episode): void {
    this.animeService.updateEpisode(this.anime().id, episode);
  }
}
