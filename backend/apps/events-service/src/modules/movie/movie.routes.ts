import { Router } from "express";
import { MovieController } from "./movie.controller";

const router = Router();

const movieController = new MovieController();

router.post("/", movieController.createMovie);

router.get("/", movieController.getMovies);

router.get("/:id", movieController.getMovie);

router.put("/:id", movieController.updateMovie);

router.delete("/:id", movieController.deleteMovie);

export default router;