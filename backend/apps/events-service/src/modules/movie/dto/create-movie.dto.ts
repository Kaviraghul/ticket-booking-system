import { MovieCertificate } from "../../../common/enum/movie-certificate.enum";
import { MovieStatus } from "../../../common/enum/movie-status.enum";


export interface CreateMovieDto {
  title: string;
  synopsis: string;
  durationInMinutes: number;
  genres: string[];
  languages: string[];
  certificate: MovieCertificate;
  releaseDate?: Date;
  posterUrl?: string;
  trailerUrl?: string;
  cast?: string[];
  directors?: string[];
  status?: MovieStatus;
}