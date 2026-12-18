import { Component, input, output } from '@angular/core';
import { Episode } from '../models/episode';

@Component({
  selector: 'app-episode-list',
  imports: [],
  templateUrl: './episode-list.html',
  styleUrl: './episode-list.css'
})
export class EpisodeList {

  episodes = input.required<Episode[]>();
  episodeChanged = output<Episode>();

  ratings: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  toggleWatched(episode: Episode): void {
    this.episodeChanged.emit({
      ...episode,
      watched: !episode.watched
    });
  }

  rateEpisode(episode: Episode, rating: number): void {
    this.episodeChanged.emit({
      ...episode,
      rating: rating
    });
  }
}