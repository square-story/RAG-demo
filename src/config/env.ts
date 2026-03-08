import { config } from 'dotenv'

config()

export const env = {
    CHROMA_API_KEY: process.env.CHROMA_API_KEY!,
    CHROMA_TENANT: process.env.CHROMA_TENANT!,
    CHROMA_DATABASE: process.env.CHROMA_DATABASE!,
}