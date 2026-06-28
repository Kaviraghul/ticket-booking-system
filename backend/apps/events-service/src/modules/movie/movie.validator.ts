import { z } from "zod";
import { MovieCertificate } from "../../common/enum/movie-certificate.enum";
import { MovieStatus } from "../../common/enum/movie-status.enum";

export const createMovieSchema = z.object({
  title: z.string().min(1),

  synopsis: z.string().min(10),

  durationInMinutes: z.number().positive(),

  genres: z.array(z.string()).min(1),

  languages: z.array(z.string()).min(1),

  certificate: z.nativeEnum(MovieCertificate),

  releaseDate: z.string().optional(),

  posterUrl: z.string().url().optional(),

  trailerUrl: z.string().url().optional(),

  cast: z.array(z.string()).optional(),

  directors: z.array(z.string()).optional(),

  status: z.nativeEnum(MovieStatus).optional(),
});

export const updateMovieSchema = createMovieSchema.partial();