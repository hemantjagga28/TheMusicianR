import { useState, useRef, useEffect } from 'react';
import { samples } from '../data/content';

/**
 * MusicPlayer Component
 * Handles audio playback, volume control, and progress tracking.
 */
export default function MusicPlayer() {
    // --- State Variables ---
    // Track which song is currently selected (index in the samples array)
    const [trackIndex, setTrackIndex] = useState(0);

    // Track whether the audio is playing or paused
    const [isPlaying, setIsPlaying] = useState(false);

    // Current playback progress (0 to 100 percent)
    const [progress, setProgress] = useState(0);

    // Formatted time strings for display
    const [currentTime, setCurrentTime] = useState('0:00');
    const [duration, setDuration] = useState('0:00');

    // Volume level (0 to 100)
    const [volume, setVolume] = useState(70);

    // --- Refs ---
    // Direct reference to the <audio> HTML element to call methods like play() or pause()
    const audioRef = useRef(null);

    // Get current track data
    const currentTrack = samples[trackIndex];

    // --- Effects ---

    // Update audio volume whenever the volume state changes
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume / 100;
        }
    }, [volume]);

    // Handle autoplay when track changes or isPlaying becomes true
    useEffect(() => {
        if (isPlaying && audioRef.current) {
            audioRef.current.play().catch(e => console.log('Autoplay prevented', e));
        }
    }, [trackIndex, isPlaying]);

    // --- Event Handlers ---

    const togglePlay = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            audio.play();
            setIsPlaying(true);
        }
    };

    const changeTrack = (direction) => {
        // Calculate new index with wrap-around logic
        // (current + direction + total) % total ensures we stay within bounds
        const newIndex = (trackIndex + direction + samples.length) % samples.length;
        setTrackIndex(newIndex);

        // If we change tracks, we generally want to start playing immediately
        if (!isPlaying) setIsPlaying(true);
    };

    const selectTrack = (index) => {
        setTrackIndex(index);
        setIsPlaying(true);
    };

    // Called repeatedly by the <audio> element as it plays
    const onTimeUpdate = () => {
        const audio = audioRef.current;
        if (!audio || !audio.duration) return;

        // Calculate percentage for the slider
        const currentProgress = (audio.currentTime / audio.duration) * 100;
        setProgress(currentProgress);
        setCurrentTime(formatTime(audio.currentTime));
    };

    // Called when audio metadata (like duration) is loaded
    const onLoadedMetadata = () => {
        const audio = audioRef.current;
        if (!audio) return;
        setDuration(formatTime(audio.duration));
    };

    // Called when the track finishes playing
    const onEnded = () => {
        // Automatically go to next track
        changeTrack(1);
    };

    // User drags the progress slider
    const onProgressChange = (e) => {
        const audio = audioRef.current;
        if (!audio || !audio.duration) return;

        const newValue = e.target.value;
        const newTime = (newValue / 100) * audio.duration;

        // Update audio position
        audio.currentTime = newTime;
        // Update slider position
        setProgress(newValue);
    };

    // Helper to format seconds into MM:SS
    const formatTime = (sec) => {
        if (!sec || isNaN(sec)) return '0:00';
        const mins = Math.floor(sec / 60);
        const secs = Math.floor(sec % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <section id="music-samples">
            <div className="section-header">
                <h2>Music Samples</h2>
                <div className="muted">Click to play official samples</div>
            </div>

            <div className="audio-player-controls">
                <div className="now-playing" id="now-playing">
                    {currentTrack.title} - {currentTrack.artist}
                </div>

                <div className="player-controls">
                    <button id="prev-track" className="player-btn" onClick={() => changeTrack(-1)}>⏮</button>
                    <button
                        id="play-pause"
                        className={`player-btn ${isPlaying ? 'pause' : 'play'}`}
                        onClick={togglePlay}
                    >
                        {isPlaying ? '⏸' : '▶'}
                    </button>
                    <button id="next-track" className="player-btn" onClick={() => changeTrack(1)}>⏭</button>

                    <div className="volume-control">
                        <button id="volume-btn" className="player-btn" onClick={() => setVolume(volume > 0 ? 0 : 70)}>
                            {volume > 30 ? '🔊' : volume > 0 ? '🔉' : '🔇'}
                        </button>
                        <input
                            type="range"
                            id="volume-slider"
                            min="0"
                            max="100"
                            value={volume}
                            onChange={(e) => setVolume(e.target.value)}
                        />
                    </div>
                </div>

                <div className="progress-container">
                    <span id="current-time">{currentTime}</span>
                    <input
                        type="range"
                        id="progress-slider"
                        min="0"
                        max="100"
                        value={progress}
                        onChange={onProgressChange}
                    />
                    <span id="duration">{duration}</span>
                </div>
            </div>

            <audio
                ref={audioRef}
                id="main-audio"
                src={currentTrack.src}
                onTimeUpdate={onTimeUpdate}
                onLoadedMetadata={onLoadedMetadata}
                onEnded={onEnded}
            />

            <div className="grid samples" id="samples-list">
                {samples.map((sample, idx) => (
                    <div
                        className="album sample-track"
                        key={idx}
                        onClick={() => selectTrack(idx)}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div style={{ width: '56px', height: '56px', borderRadius: '10px', background: 'linear-gradient(135deg,var(--accent),#ffb36b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: '#081826', fontSize: '18px' }}>
                                {trackIndex === idx && isPlaying ? '⏸' : '▶'}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: '700', marginBottom: '4px' }}>{sample.title}</div>
                                <div className="muted">{sample.artist} • {sample.time}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="samples-more">
                <h4>Licensing</h4>
                <p className="muted">
                    To request stems, publishing or sync licensing, contact{' '}
                    <a className="accent-link" href="mailto:licensing@karanaujla.com">licensing@karanaujla.com</a>.
                </p>
            </div>
        </section>
    );
}
