export default function Navbar() {
    return (
        <header>
            <div className="brand">
                <div className="logo">KA</div>
                <div>
                    <div className="artist-name">Karan Aujla</div>
                    <div className="sub">Punjabi • Bhangra • Pop</div>
                </div>
            </div>
            <nav>
                <a href="#about">About</a>
                <a href="#discography">Discography</a>
                <a href="#tour">Tour</a>
                <a href="#band">Team</a>
                <a href="#gallery">Gallery</a>
                <a href="#contact">Contact</a>
            </nav>
        </header>
    );
}
