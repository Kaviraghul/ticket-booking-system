import { Types } from "mongoose";

export interface CreateMovieRequest {
  title: string;
  description: string;
  duration: number;
  genre: string[];
  languages: string[];
  releaseDate?: Date;
  posterUrl?: string;
  trailerUrl?: string;
  cast?: Types.ObjectId[];
}