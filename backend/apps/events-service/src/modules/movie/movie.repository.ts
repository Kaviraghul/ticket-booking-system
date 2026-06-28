import { CreateMovieDto } from "./dto/create-movie.dto";
import { UpdateMovieDto } from "./dto/update-movie.dto";
import { Movie } from "./movie.model";
// import { FilterQuery } from 'mongoose';
import { IMovie } from "./movie.types";
import { Filter } from 'mongodb';

export class MovieRepository {

  async create(movie: CreateMovieDto) {
    return Movie.create(movie);
  }

  async findById(id: string) {
    return Movie.findOne({
      _id: id,
      deletedAt: null,
    });
  }

  async findByTitle(title: string) {
    return Movie.findOne({
      title,
      deletedAt: null,
    });
  }

  async findAll(
    filter: Filter<IMovie>,
    skip: number,
    limit: number
) {
    return Movie.find(filter)
        .skip(skip)
        .limit(limit)
        .sort({
            releaseDate: -1,
        })
        .lean();
}

  async count(filter: any) {
    return Movie.countDocuments(filter);
  }

  async update(id: string, movie: UpdateMovieDto) {
    return Movie.findByIdAndUpdate(
      id,
      movie,
      {
        new: true,
      }
    );
  }

  async softDelete(id: string) {    
    return Movie.findByIdAndUpdate(
      id,
      {
        deletedAt: new Date(),
      },
      {
        new: true,
      }
    );
  }
}