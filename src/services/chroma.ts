import { CloudClient } from "chromadb";
import { env } from '@/config/env.js'
const chroma = new CloudClient({
    apiKey: env.CHROMA_API_KEY,
    tenant: env.CHROMA_TENANT,
    database: env.CHROMA_DATABASE
});

export default await chroma.getOrCreateCollection({ name: 'pdf-embeddings' })
