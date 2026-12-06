export interface OpenLibraryBook {
  key: string;
  title: string;
  author_name?: string[];
}

export interface OpenLibraryResponse {
  numFound: number;
  docs: OpenLibraryBook[];
}