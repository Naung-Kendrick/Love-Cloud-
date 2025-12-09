export enum AppState {
  LOCKED = 'LOCKED',
  WELCOME = 'WELCOME',
  DASHBOARD = 'DASHBOARD'
}

export enum Tab {
  LOVE_ZONE = 'LOVE_ZONE',
  MUSIC = 'MUSIC',
  GALLERY = 'GALLERY',
  NOTES = 'NOTES'
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: string;
}

export interface Note {
  id: string;
  content: string;
  icon: string;
}

export interface Photo {
  id: string;
  url: string;
  caption: string;
}