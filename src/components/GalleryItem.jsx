import React, { memo } from 'react';

// React.memo (personal research): skips re-rendering unchanged photos when the filter changes.
const GalleryItem = memo(({ photo, onOpen }) => (
  <button className="gallery-item" onClick={() => onOpen(photo)} aria-label={`Open photo: ${photo.caption}`}>
    <img src={photo.src} alt={photo.alt} loading="lazy" />
    <span>{photo.caption}</span>
  </button>
));
GalleryItem.displayName = 'GalleryItem';

export default GalleryItem;
