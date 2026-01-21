import fs from 'fs/promises';
import { v2 as cloudinary } from 'cloudinary';
import { fileURLToPath } from 'url';
import path from 'path';
import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from './errors.js';

/*const isFileExist = async (filePath) => {
  const image = filePath.split('/').pop()
  // Get the directory name of the current module
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);
  // Construct the full path to the file
  const filePaths = path.join(dirname, '../uploads', image);
  console.log(filePaths)
  try {
    const isExist = await fs.access(filePaths);
    return true;
  } catch (error) {
    console.log('File does not exist or is not accessible:', error.message);
    return false;
  }
  // Check if the file exists before trying to delete it
  
  try {
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
      console.log('File deleted successfully');
    } else {
      console.log('File does not exist, no need to delete');
    }
  } catch (err) {
    console.error('Error during file operation:', err);
  }
};*/

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARI_SECRET_KEY
});
/*const useCloudinary = async (filePath) => {
  /*  try {
      console.log('file from cloudinary: ', filePath)
  
      isFileExist(filePath)
      // Validate file existence
  
  
      /*  const response = await cloudinary.uploader.upload(filePath, {
          resource_type: 'auto',
          folder: 'expo-backend/profile',
    
        });
        //delete file
        await fs.unlink(filePath);
        console.log('from cloudinary: ', res)
        return response;
      } catch (error) {
        try {
          await fs.unlink(filePath);
        } catch (error) {
          console.error(error);
        }
        console.log('Failed to upload');*/
// return null;
//  }
/*try {
  const isExist = await isFileExist(filePath)
  if (isExist) {
    try {
      const response = await cloudinary.uploader.upload(filePath, {
        resource_type: 'auto',
        folder: 'expo-backend/profile',
      });

      await fs.unlink(filePath);
      return response
    } catch (err) {

      try {
        await fs.unlink(filePath);
      } catch (err) {
        console.log('failed');

      }

    }

  }
} catch (err) {
  console.log('Error:', err.message);

}
};*/


/*import fs from 'fs/promises';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_SECRET_KEY // Fixed: was CLOUDINARI_SECRET_KEY
});

const useCloudinary = async (filePath) => {
  try {
    console.log('Uploading file to Cloudinary:', filePath);
    
    // Validate file existence
    try {
      await fs.access(filePath);
    } catch (error) {
      console.error('File does not exist or is not accessible:', filePath);
      throw new Error('File not found');
    }

    const response = await cloudinary.uploader.upload(filePath, {
      resource_type: 'auto',
      folder: 'expo-backend/profile',
    });

    // Delete local file after successful upload
    try {
      await fs.unlink(filePath);
      console.log('Local file deleted successfully');
    } catch (deleteError) {
      console.warn('Failed to delete local file:', deleteError.message);
      // Don't throw error here as upload was successful
    }

    console.log('Upload successful:', response.secure_url);
    return response;
    
  } catch (error) {
    console.error('Failed to upload to Cloudinary:', error);
    
    // Clean up local file even if upload failed
    try {
      await fs.unlink(filePath);
      console.log('Local file cleaned up after failed upload');
    } catch (cleanupError) {
      console.error('Failed to clean up local file:', cleanupError);
    }
    
    return null;
  }
};

export default useCloudinary;
*/

const useCloudinary = async (filePath) => {
  try {

    try {
      await fs.access(filePath);
    } catch (err) {
      console.log('Error:', err.message);
      throw badRequestError('File does not exist');
    }
    const response = await cloudinary.uploader.upload(filePath, {
      resource_type: 'auto',
      folder: 'expo-backend/profile',
    });
    try {
      await fs.unlink(filePath);
      console.log('file delete successfully');
    } catch (deleteErr) {
      console.log('Error:', deleteErr.message);

    }


    return response.url;
  } catch (err) {
    try {
      await fs.unlink(filePath);
      console.log('Successfully clean up after upload failure')
    } catch (err) {
      console.log('Error: failed to clean up after upload failure', err);

    }
  }
};

export default useCloudinary;