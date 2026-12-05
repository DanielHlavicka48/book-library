export interface Character {
  id: string;
  name: string;
  type: 'main' | 'side';

  species?: string;
  gender?: string;
  age?: string;
  height?: string;
  eyeColor?: string;
  hairColor?: string;
  notes?: string;
}