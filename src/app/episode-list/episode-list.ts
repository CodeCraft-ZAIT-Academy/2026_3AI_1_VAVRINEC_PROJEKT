import { Component, input } from '@angular/core';
import { Episode } from '../models/episode';

@Component({
  selector: 'app-episode-list',
  imports: [],
  templateUrl: './episode-list.html',
  styleUrl: './episode-list.css'
})
export class EpisodeList {

  episodes = input.required<Episode[]>();

  toggleWatched(episode: Episode) {
    episode.watched = !episode.watched;
    
  }

  ratings: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  rateEpisode(episode: Episode, rating: number) {
  episode.rating = rating;
}

}