import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import {
  OpenLibraryBook,
  OpenLibraryResponse
} from '../models/open-library';

@Injectable({
  providedIn: 'root'
})
export class OpenLibraryService {

  private http = inject(HttpClient);

  private readonly API_URL =
    'https://openlibrary.org/search.json';

  async searchBooks(
    query: string
  ): Promise<OpenLibraryBook[]> {

    const response = await firstValueFrom(

      this.http.get<OpenLibraryResponse>(
        this.API_URL,
        {
          params: {
            q: query,
            fields: 'key,title,author_name',
            limit: '10'
          }
        }
      )

    );

    return response.docs;

  }
}