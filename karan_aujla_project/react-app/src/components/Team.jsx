import { members } from '../data/content';

export default function Team() {
    return (
        <section id="band">
            <div className="section-header">
                <h2>Team & Collaborators</h2>
                <div className="muted">People behind the music</div>
            </div>

            <div className="grid members" id="members-list">
                {members.map((m, idx) => (
                    <article className="member" key={idx}>
                        <div className="avatar">{m.initials}</div>
                        <div>
                            <div className="name">{m.name}</div>
                            <div className="role">{m.role}</div>
                            <div className="muted" style={{ marginTop: '8px' }}>{m.bio}</div>
                        </div>
                    </article>
                ))}
            </div>

            <div className="bio-more">
                <h3>Management</h3>
                <p className="muted">For bookings and press, contact management at the email in the contact panel.</p>
            </div>
        </section>
    );
}
