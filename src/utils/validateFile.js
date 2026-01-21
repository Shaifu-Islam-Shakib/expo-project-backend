import path from 'path'

const validateFile = (file) => {
  const security_config = {
    allowedExtension: ['jpeg', 'jpg', 'gif', 'zip', 'png', 'pdf', 'txt', 'doc', 'webp'],
    allowedMimeType: [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'application/pdf',
      'text/plain',
      'application/zip'
    ]
  };
  const mimeType = file.mimetype;
  const ext = path.extname(file.originalname).toLowerCase().replace('.', '');

  //check for allowed mimetype
  if (!security_config.allowedMimeType.includes(mimeType)) {
    return new Error(`Invalid Mime Type: ${mimeType}`);
  }

  //check for allowedExtension
  if (!security_config.allowedExtension.includes(ext)) {
    
    return new Error(`Invalid extension: ${ext}`);
  }



  //check for double extension
  if (ext !== path.extname(file.originalname.toLowerCase()).replace('.', '')
  ) {
    return new Error('Double extension detected');
  }

  // checking for hidden file 
  if (path.basename(file.originalname).startsWith('.')) {
    return new Error("Hidden file are not allowed");
  }
  return null;
};



export default validateFile;