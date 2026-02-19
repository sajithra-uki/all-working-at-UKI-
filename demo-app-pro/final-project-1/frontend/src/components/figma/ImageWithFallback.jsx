import React, { useState } from 'react';

const ImageWithFallback = ({ src, alt, className, ...props }) => {
  const [error, setError] = useState(false);
  
  const fallbackImage = 'https://via.placeholder.com/400x300?text=Image+Not+Available';
  
  return (
    <img
      src={error ? fallbackImage : src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      {...props}
    />
  );
};

export default ImageWithFallback;