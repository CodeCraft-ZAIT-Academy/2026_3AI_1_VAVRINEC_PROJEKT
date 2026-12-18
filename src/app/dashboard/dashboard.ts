import { Component, inject, computed } from '@angular/core';
import { AnimeService } from '../services/anime.service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  animeService = inject(AnimeService);

  totalAnime = computed(() =>
    this.animeService.animes().length
  );

  totalWatchedEpisodes = computed(() => {
    let count = 0;

    for (let anime of this.animeService.animes()) {
      count += anime.episodes.filter(e => e.watched).length;
    }

    return count;
  });

  completedAnime = computed(() =>
    this.animeService.animes().filter(anime =>
      anime.totalEpisodes > 0 &&
      anime.episodes.filter(e => e.watched).length
        === anime.totalEpisodes
    ).length
  );
}