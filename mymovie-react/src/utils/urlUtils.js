// utils/urlUtils.js
export const getImageUrl = (url) => {
  if (!url) return "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=No+Image";
  
  // If it's already a full URL, return as is
  if (url.startsWith('http')) {
    return url;
  }
  
  // If it's a relative path, prepend the backend URL
  if (url.startsWith('/')) {
    return `http://localhost:8080${url}`;
  }
  
  // If it's just a filename, assume it's in uploads/images
  return `http://localhost:8080/uploads/images/${url}`;
};

export const getTrailerUrl = (url) => {
  if (!url) return null;
  
  if (url.startsWith('http')) {
    return url;
  }
  
  if (url.startsWith('/')) {
    return `http://localhost:8080${url}`;
  }
  
  return url;
};