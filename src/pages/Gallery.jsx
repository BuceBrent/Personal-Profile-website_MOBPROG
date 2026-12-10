import React, { useState, useMemo, useCallback, useTransition } from 'react';
import GalleryItem from '../components/GalleryItem';
import Modal from '../components/Modal';
import { photos, categories } from '../data/gallery';
import useDocumentTitle from '../hooks/useDocumentTitle';

const Gallery = () => {
  useDocumentTitle('Gallery');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [isPending, startTransition] = useTransition();

  const visible = useMemo(
    () => (filter === 'All' ? photos : photos.filter((p) => p.category === filter)),
    [filter]
  );
  const open = useCallback((photo) => setSelected(photo), []);
  const close = useCallback(() => setSelected(null), []);

  return (
    <main className="container">
      <h1>Gallery</h1>
      <div className="filters" role="group" aria-label="Filter photos by category">
        {categories.map((c) => (
          <button key={c} className="btn ghost" aria-pressed={filter === c} onClick={() => startTransition(() => setFilter(c))}>
            {c}
          </button>
        ))}
        {isPending && <span className="muted">Filtering...</span>}
      </div>
      <div className="gallery-grid">
        {visible.map((p) => <GalleryItem key={p.id} photo={p} onOpen={open} />)}
      </div>
      <Modal isOpen={!!selected} onClose={close}>
        {selected && (
          <>
            <img src={selected.src} alt={selected.alt} />
            <h2>{selected.caption}</h2>
            <p className="muted">{selected.category}</p>
          </>
        )}
      </Modal>
    </main>
  );
};

export default Gallery;
