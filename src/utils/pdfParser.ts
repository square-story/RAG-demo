import { PDFParse } from 'pdf-parse';

export async function extractText(buffer: Buffer) {
    const data = await new PDFParse(new Uint8Array(buffer)).getText();
    return data.text;
}