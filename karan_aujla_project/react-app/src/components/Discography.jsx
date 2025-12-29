import { useState } from 'react';
import { albums, hitTracks } from '../data/content';

export default function Discography() {
    const [activeTab, setActiveTab] = useState('albums');

    return (
        <section id="discography">
            <div className="section-header">
                <h2>Discography</h2>
                <div className="muted">Albums & Singles</div>
            </div>

            <div className="discography-tabs" id="discography-tabs">
                <button
                    className={`tab-btn ${activeTab === 'albums' ? 'active' : ''}`}
                    onClick={() => setActiveTab('albums')}
                >
                    Albums
                </button>
                <button
                    className={`tab-btn ${activeTab === 'tracks' ? 'active' : ''}`}
                    onClick={() => setActiveTab('tracks')}
                >
                    Singles
                </button>
            </div>

            <div className={`tab-content ${activeTab === 'albums' ? 'active' : ''}`} id="albums-tab">
                <div className="grid albums" id="albums-list">
                    {albums.map((album) => (
                        <article className="album" key={album.id}>
                            <div className="album-head">
                                <div className="art">{album.id.toUpperCase()}</div>
                                <div>
                                    <h3>{album.title}</h3>
                                    <div className="muted">{album.type} • {album.year}</div>
                                </div>
                            </div>
                            <ul className="tracks">
                                {album.tracks.map((track, idx) => (
                                    <li className="track" key={idx}>
                                        <span>{track.title}</span><span className="sample-stub">{track.time}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="small muted" style={{ marginTop: '8px' }}>
                                Credits: {album.credits?.producer || '—'}
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <div className={`tab-content ${activeTab === 'tracks' ? 'active' : ''}`} id="tracks-tab">
                <div className="grid tracks-grid" id="tracks-list">
                    {hitTracks.map((track, idx) => (
                        <article className="track-item" key={idx}>
                            <div className="track-cover">{track.title.charAt(0)}</div>
                            <div className="track-info">
                                <h4>{track.title}</h4>
                                <div className="track-meta">
                                    {track.album} • {track.year} • {track.duration} • {track.views}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <div className="discography-more">
                <h3>Credits & notes</h3>
                <p className="muted" id="dynamic-notes">
                    Albums include collaborations with producers like Ikky and Tru Skool. Hit singles like "Hint", "Courtside" and "2 AM" have dominated Punjabi charts.
                </p>
            </div>
        </section>
    );
}
