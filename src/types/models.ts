export interface TeamDto {
  id: number;
  name: string;
  coach: string;
}

export interface PlayerDto {
  id: number;
  name: string;
  birthYear: number;
  position: string;
  teamId: number | null;
  team?: string;
}

export type ViewState =
  | { name: 'teams' }
  | { name: 'team-form'; id?: number }
  | { name: 'players' }
  | { name: 'player-form'; id?: number };