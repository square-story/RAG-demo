import { Router, type Request, type Response } from "express";
import { createEmbedding } from "@/services/embedding.js";
import chroma from "@/services/chroma.js";
import askGPT from "@/services/openai.js";

const router: Router = Router()

router.post('/', async (req: Request, res: Response) => {
    try {
        const { query } = req.body;
        if (!query) {
            return res.status(400).json({ message: 'Query is required' })
        }

        const embedding = await createEmbedding(query);
        const results = await chroma.query({
            queryEmbeddings: [embedding as number[]],
            nResults: 5
        });

        const context = results.documents.join('\n');
        const answer = await askGPT(query, context);

        return res.status(200).json({ answer });
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Internal server error' })
    }
})

export default router