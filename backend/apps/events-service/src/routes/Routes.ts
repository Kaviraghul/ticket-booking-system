import { Router } from "express";

import movieRoutes from "../modules/movie/movie.routes";

const router = Router();

router.use("/movies", movieRoutes);

export default router;