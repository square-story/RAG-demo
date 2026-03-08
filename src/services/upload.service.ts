import { extractText } from '@/utils/pdfParser.js';
import { chunkText } from '@/services/chunker.js';
import { createEmbedding } from '@/services/embedding.js';
import chroma from '@/services/chroma.js';

class UploadService {
    async processPdf(buffer: Buffer) {
        const text = await extractText(buffer);
        const chunks = chunkText(text);

        for (let i = 0; i < chunks.length; i++) {
            const embedding = await createEmbedding(chunks[i] as string);
            await chroma.add({
                ids: [`chunk-${Date.now()}-${i}`],
                embeddings: [embedding as number[]],
                documents: [chunks[i] as string],
                metadatas: [{
                    chunkIndex: i
                }]
            });
        }
    }
}

export const uploadService = new UploadService();
