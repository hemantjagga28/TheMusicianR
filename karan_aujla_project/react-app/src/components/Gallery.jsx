import { useState, useEffect } from 'react';
import { gallery } from '../data/content';

export default function Gallery() {
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') setSelectedImage(null);
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    return (
        <section id="gallery">
            <div className="section-header">
                <h2>Photo Gallery</h2>
                <div className="muted">Press & live photos</div>
            </div>
            <div className="grid gallery" id="gallery-grid">
                {gallery.map(item => (
                    <div
                        className="photo"
                        key={item.id}
                        onClick={() => setSelectedImage(item.src)}
                    >
                        <img src={item.src} alt={item.alt || 'Gallery image'} />
                    </div>
                ))}
            </div>

            {/* Modal */}
            <div
                className={`modal ${selectedImage ? 'open' : ''}`}
                id="modal"
                onClick={(e) => { if (e.target.id === 'modal') setSelectedImage(null); }}
            >
                <div className="inner">
                    <button
                        id="close-modal"
                        aria-label="Close modal"
                        onClick={() => setSelectedImage(null)}
                    >
                        ✕
                    </button>
                    <div id="modal-content">
                        {selectedImage && <img src={selectedImage} alt="Full size" />}
                    </div>
                </div>
            </div>
        </section>
    );
}
