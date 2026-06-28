import { Router } from "express";
import { MovieController } from "./movie.controller";
import { asyncHandler } from "@ticket-booking/shared/dist/middleware/asyncHandler";

const router = Router();

const movieController = new MovieController();

router.post("/", asyncHandler(movieController.createMovie));

router.get("/", asyncHandler(movieController.getMovies));

router.get("/:id", asyncHandler(movieController.getMovie));

router.put("/:id", asyncHandler(movieController.updateMovie));

router.delete("/:id", asyncHandler(movieController.deleteMovie));

export default router;