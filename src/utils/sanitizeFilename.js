import path from 'path';
const sanitizeFilename = (filename) => {

  if (!filename || typeof filename !== 'string') {
    throw new Error('Invalid filename type');
  }

  let sanitized = filename.trim();

  // Check for dangerous length
  if (sanitized.length === 0 || sanitized.length > 255) {
    throw new Error('Filename length invalid');
  }

  // Remove NULL bytes first (most dangerous)
  if (sanitized.includes('\0')) {
    throw new Error('NULL byte detected in filename');
  }

  // Remove control characters
  sanitized = sanitized.replace(/[\x00-\x1f\x7f]/g, '');

  // Remove shell metacharacters
  sanitized = sanitized.replace(/[<>"'|&;()]/g, '');

  // Remove path separators (more comprehensive)
  sanitized = sanitized.replace(/[\/\\]/g, '');

  // Remove dangerous sequences
  sanitized = sanitized.replace(/(\.\.[\\/])|(\\$)/g, ''); // ..\/ and $ 

  // Limit to safe characters only
  sanitized = sanitized.replace(/[^a-zA-Z0-9._-]/g, '');

  // Ensure it doesn't start or end with dot (hidden files)
  sanitized = sanitized.replace(/^\.+|\.+$/g, '');

  // Ensure reasonable length
  if (sanitized.length > 100) {
    sanitized = sanitized.substring(0, 100);
  }

  // Final validation
  if (!sanitized || sanitized.length < 1) {
    throw new Error('Filename empty after sanitization');
  }
  
  return `${path.basename(sanitized, path.extname(sanitized))}-${Date.now()}${path.extname(filename)}`;
};

// Additional validation for the full path
export default sanitizeFilename