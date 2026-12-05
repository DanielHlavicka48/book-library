import { Character } from './character';

export interface Book {
  id: string;
  title: string;
  author: string;
  genre?: string;

  characters?: Character[];
}