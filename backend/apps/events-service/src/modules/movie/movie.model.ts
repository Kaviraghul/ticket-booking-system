import { Schema, model, Types } from "mongoose";
import { MovieCertificate } from "../../common/enum/movie-certificate.enum";
import { MovieStatus } from "../../common/enum/movie-status.enum";

const movieSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    synopsis: {
      type: String,
      required: true,
    },

    durationInMinutes: {
      type: Number,
      required: true,
      min: 1,
    },

    genres: {
      type: [String],
      default: [],
    },

    languages: {
      type: [String],
      default: [],
    },

    certificate: {
      type: String,
      enum: Object.values(MovieCertificate),
      required: true,
    },

    releaseDate: {
      type: Date,
    },

    posterUrl: {
      type: String,
    },

    trailerUrl: {
      type: String,
    },

    cast: [
      {
        type: Types.ObjectId,
        ref: "Artist",
      },
    ],

    directors: [
      {
        type: Types.ObjectId,
        ref: "Artist",
      },
    ],

    status: {
      type: String,
      enum: Object.values(MovieStatus),
      default: MovieStatus.COMING_SOON,
    },

    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

movieSchema.index({
  title: "text",
});

movieSchema.index({
  status: 1,
});

movieSchema.index({
  releaseDate: -1,
});

export const Movie = model("Movie", movieSchema);