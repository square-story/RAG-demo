import { Router } from 'express'
import multer from 'multer'
import { uploadController } from '@/controllers/upload.controller.js'

const router: Router = Router();
const upload = multer();

router.post('/', upload.single('file'), uploadController.uploadPdf);

export default router
