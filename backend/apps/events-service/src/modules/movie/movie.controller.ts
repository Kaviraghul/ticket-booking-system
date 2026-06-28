import { Request, Response } from "express";
import { MovieService } from "./movie.service";

const movieService = new MovieService();

export class MovieController {

    async createMovie(req: Request, res: Response) {

        const movie = await movieService.createMovie(req.body);

        return res.status(201).json({
            success: true,
            data: movie
        });
    }

    async getMovie(req: Request, res: Response) {

        const movie = await movieService.getMovie(req.params.id as string);

        return res.status(200).json({
            success: true,
            data: movie
        });
    }

    async getMovies(req: Request, res: Response) {

        const page = Number(req.query.page ?? 1);

        const limit = Number(req.query.limit ?? 10);

        const filter: Record<string, unknown> = {
            deletedAt: null
        };

        if (req.query.search) {
            filter.$text = {
                $search: req.query.search
            };
        }

        if (req.query.genre) {
            filter.genres = req.query.genre;
        }

        if (req.query.language) {
            filter.languages = req.query.language;
        }

        if (req.query.status) {
            filter.status = req.query.status;
        }

        const movies = await movieService.getMovies(
            filter,
            page,
            limit
        );

        return res.status(200).json({
            success: true,
            data: movies
        });
    }

    async updateMovie(req: Request, res: Response) {

        const movie = await movieService.updateMovie(
            req.params.id as string,
            req.body
        );

        return res.status(200).json({
            success: true,
            data: movie
        });
    }

    async deleteMovie(req: Request, res: Response) {

        await movieService.deleteMovie(req.params.id as string);

        return res.status(200).json({
            success: true,
            message: "Movie deleted successfully"
        });
    }

}