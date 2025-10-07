export enum Language {
  EN = 'en',
  TE = 'te',
  HI = 'hi',
  TA = 'ta',
  KA = 'ka',
}

export interface TempleText {
  name: string;
  description: string;
  famousFor: string;
  sevas: string[];
  darshan: string[];
}

export interface Review {
  author: string;
  comment: string;
  rating: number;
}

export interface User {
  name: string;
  email: string;
  picture: string;
}

export interface Temple {
  id: number;
  images: string[];
  district: string;
  text: {
    [key in Language]?: TempleText;
  };
  transport: {
    bus: number;
    train: number;
    airport: number;
    taxi: number;
  };
  timings: {
    open: string;
    closed: string;
  };
  rating: number;
  reviews: Review[];
  coordinates: {
    lat: number;
    lon: number;
  };
}