import { Router } from "express";
import { getAllBooks } from "../controllers/bookController";

const router: Router = Router();

router.get("/", getAllBooks);

export default router;
