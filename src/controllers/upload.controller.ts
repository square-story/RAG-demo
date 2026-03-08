import { type Request, type Response, type NextFunction } from 'express';
import { uploadService } from '@/services/upload.service.js';

class UploadController {
    async uploadPdf(req: Request, res: Response, next: NextFunction) {
        try {
            if (!req.file) {
                return res.status(400).json({ success: false, message: 'No file uploaded', data: null });
            }

            await uploadService.processPdf(req.file.buffer);

            return res.status(200).json({ success: true, message: 'Document stored successfully', data: null });
        } catch (error) {
            console.error(error);
            next(error);
        }
    }
}

export const uploadController = new UploadController();
