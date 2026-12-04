import { Episode } from './episode';

export interface Anime {
  id: number;
  title: string;
  description: string;
  image: string;
  totalEpisodes: number;
  episodes: Episode[];
}