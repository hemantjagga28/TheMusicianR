export default function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            time: new Date().toLocaleString()
        };

        // validation
        if (!data.name || data.name.length < 3) {
            alert("Name is required and must be at least 3 characters.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!data.email || !emailRegex.test(data.email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!data.message || data.message.length < 5) {
            alert("Message is required and must be at least 5 characters.");
            return;
        }

        // 🔹 SAVE TO LOCAL STORAGE
        localStorage.setItem("contactFormData", JSON.stringify(data));

        alert('Form data saved to Local Storage.');

        e.target.reset();
    };

    return (
        <section id="contact">
            <div className="section-header">
                <h2>Contact</h2>
                <div className="muted">Booking, press or fan mail</div>
            </div>

            <div className="contact">
                <form id="contact-form" onSubmit={handleSubmit} noValidate>
                    <div className="field-row">
                        <input type="text" name="name" id="name" placeholder="Full name" required />
                        <input type="email" name="email" id="email" placeholder="Email" required />
                    </div>

                    <div className="field-row">
                        <input type="tel" name="phone" id="phone" placeholder="Phone (optional)" />
                        <select name="subject" id="reason" defaultValue="booking">
                            <option value="booking">Booking / Performance</option>
                            <option value="collab">Collaboration</option>
                            <option value="press">Press / Media</option>
                            <option value="fan">General fan message</option>
                        </select>
                    </div>

                    <textarea name="message" id="message" placeholder="Write your message" rows="6"></textarea>

                    <label className="small"><input type="checkbox" id="subscribe" /> Subscribe to email updates</label>

                    <div className="form-actions">
                        <button className="btn" type="submit">Send message</button>
                        <div className="muted">Management will review and reply.</div>
                    </div>
                </form>

                <aside className="contact-side">
                    <h3>Team Contacts</h3>
                    <p className="muted">Bookings: <strong className="accent">bookings@karanaujla.com</strong></p>
                    <p className="muted">Management: <strong className="accent">management@karanaujla.com</strong></p>
                    <p className="muted">Social: <strong className="accent">@karanaujla</strong></p>
                </aside>
            </div>
        </section>
    );
}
