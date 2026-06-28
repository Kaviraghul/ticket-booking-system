import { Router } from "express";
import { MovieController } from "./movie.controller";
import { asyncHandler } from "@ticket-booking/shared/dist/middleware/asyncHandler";
import { validateRequest } from "../../common/middleware/validate-request";
import { createMovieSchema, updateMovieSchema } from "./movie.validator";

const router = Router();

const movieController = new MovieController();

router.post("/", validateRequest(createMovieSchema), asyncHandler(movieController.createMovie));

router.get("/", asyncHandler(movieController.getMovies));

router.get("/:id", asyncHandler(movieController.getMovie));

router.put("/:id", validateRequest(updateMovieSchema), asyncHandler(movieController.updateMovie));

router.delete("/:id", asyncHandler(movieController.deleteMovie));

export default router;