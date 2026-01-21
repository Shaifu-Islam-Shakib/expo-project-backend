import multer from 'multer';
import path from 'path'
import validateFile from '../utils/validateFile.js'
import sanitizeFilename from '../utils/sanitizeFilename.js'
// For directory path
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const currentDir = dirname(fileURLToPath(import.meta.url));
const finalPath = path.join(currentDir, '../uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {

    cb(null, finalPath);
  },
  filename: function (req, file, cb) {

    try {
      const fileNames = sanitizeFilename(file.originalname);
      console.log('filenames: ', fileNames);
      cb(null, fileNames);
    } catch (error) {

      cb(new Error(error.message), false);
    }
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    
    const validateError = validateFile(file);

    if (validateError) {
      return cb(validateError, false);
    }
    cb(null, true);
  }

});
export default upload;