export default function Hero() {
    return (
        <section className="hero">
            <div className="intro">
                <h1>Karan Aujla</h1>
                <p className="lead">
                    Jaskaran Singh Aujla — Punjabi singer, rapper and songwriter. Known for charting singles and global Punjabi pop influence. Browse music, tour dates and contact for bookings.
                </p>

                <div className="cta">
                    <a className="btn" href="#music-samples">Listen</a>
                    <a className="btn ghost" href="#merch">Merch</a>
                </div>

                <div className="meta">Notable: "Tauba Tauba", "For a Reason", "Wavy", "MF Gabhru!"</div>
            </div>

            <aside className="cover">
                <img src="/aujla.jpg" alt="Karan Aujla Official Cover" className="cover-image" />
                <div className="cover-meta">
                    <div className="title">AUJLA</div>
                    <div className="year">Since 2016</div>
                </div>
            </aside>
        </section>
    );
}
