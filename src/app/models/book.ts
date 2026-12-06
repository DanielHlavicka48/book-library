import { Character } from './character';
import { StoredImage } from './stored-image';
import { BookMap } from './book-map';
import { Reading } from './reading';

export interface Book {
  id: string;
  title: string;
  author: string;
  genre?: string;

  characters?: Character[];
  cover?: StoredImage;
  maps?: BookMap[];
  reading?: Reading;
}