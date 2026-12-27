import {Router}  from 'express';
import { addFacts, getFacts, getRandomFact } from '../controller/facts.controller';

const router = Router();

router.get("/api/facts", getFacts);
router.get("/api/facts/random",getRandomFact);
router.post("/api/facts/add", addFacts);

export default router;