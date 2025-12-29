import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tours, tourNotesByCountry } from '../data/content';

export default function Tour() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('All Shows');

    const countries = ['All Shows', ...new Set(tours.map(t => t.country))];

    const filteredTours = filter === 'All Shows'
        ? tours
        : tours.filter(t => t.country === filter);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    return (
        <section id="tour">
            <div className="section-header">
                <h2>Tour Dates</h2>
                <div className="muted">Upcoming shows</div>
            </div>

            <div className="tour-filters" id="tour-filters">
                {countries.map(country => (
                    <button
                        key={country}
                        className={`tour-filter-btn ${filter === country ? 'active' : ''}`}
                        onClick={() => setFilter(country)}
                    >
                        {country}
                    </button>
                ))}
            </div>

            <div className="tour-wrap">
                <table aria-label="Upcoming tour dates" id="tour-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Venue</th>
                            <th>City</th>
                            <th>Tickets</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTours.length > 0 ? (
                            filteredTours.map((t, idx) => (
                                <tr key={idx}>
                                    <td>{formatDate(t.date)}</td>
                                    <td>{t.venue}</td>
                                    <td>{t.city}</td>
                                    <td>
                                        {t.tickets ? (
                                            <button className="buy-btn" onClick={() => navigate("/tickets")}>
                                                Buy tickets
                                            </button>
                                        ) : (
                                            <span className="small muted">TBA</span>
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', color: 'var(--muted)', padding: '40px 0' }}>
                                    No upcoming shows found for {filter}.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <div className="tour-notes">
                    <h4>Important info</h4>
                    <p className="muted" id="tour-notes-content">
                        {tourNotesByCountry[filter] || tourNotesByCountry['All Shows']}
                    </p>
                </div>
            </div>
        </section>
    );
}
