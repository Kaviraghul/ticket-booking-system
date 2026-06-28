import { AppError } from "@ticket-booking/shared/dist/errors/AppErrors";
import { CreateMovieDto } from "./dto/create-movie.dto";
import { UpdateMovieDto } from "./dto/update-movie.dto";
import { MovieRepository } from "./movie.repository";
import { HttpStatus } from "@ticket-booking/shared/dist/constants/HttpStatus";

export class MovieService {

    private repository = new MovieRepository();

    async createMovie(movie: CreateMovieDto) {

        const existingMovie = await this.repository.findByTitle(movie.title);

        if (existingMovie) {
            throw new AppError(
                    HttpStatus.CONFLICT,
                    "Movie already exists"
                );
        }

        return this.repository.create(movie);
    }

    async getMovie(id: string) {
        const movie = await this.repository.findById(id);

        if (!movie) {
            throw new AppError(
                HttpStatus.NOT_FOUND,
                "Movie not found"
            );
        }
        
        return movie;
    }

    async getMovies(filter: any, page: number, limit: number) {

        const skip = (page - 1) * limit;

        const movies = await this.repository.findAll(
            filter,
            skip,
            limit
        );

        const total = await this.repository.count(filter);

        return {
            movies,
            total,
            page,
            limit,
        };
    }
    
    async updateMovie(
        id: string,
        movie: UpdateMovieDto
    ) {
        return this.repository.update(id, movie);
    }

    async deleteMovie(id: string) {
        return this.repository.softDelete(id);
    }

}