export default function TicketForm() {

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            address: formData.get("address"),
            ticketType: formData.get("ticketType"),
            message: formData.get("message"),
            time: new Date().toLocaleString(),
        };

        // VALDATION START
        if (!data.name || data.name.length < 3) {
            alert("Name is required and must be at least 3 characters.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!data.email || !emailRegex.test(data.email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (data.phone) {
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(data.phone)) {
                alert("Phone number must be 10 digits.");
                return;
            }
        }

        if (!data.address) {
            alert("Address is required.");
            return;
        }

        if (!data.ticketType) {
            alert("Please select a ticket type.");
            return;
        }
        // VALIDATION END


        localStorage.setItem(
            "ticketBookingData",
            JSON.stringify(data)
        );

        alert("Ticket booking saved!");
        e.target.reset();
    };

    return (
        <section className="contact-section">
            <h2>Book Tickets</h2>

            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Full name" required />
                <input name="email" placeholder="Email" required />
                <input name="phone" placeholder="Phone (optional)" />

                <input name="address" placeholder="Address" />

                {/* Ticket Type Dropdown */}
                <select name="ticketType" required>
                    <option value="">Select Ticket Type</option>
                    <option value="Fanpit">Fanpit</option>
                    <option value="GA Area">GA Area</option>
                    <option value="VIP Area">VIP Area</option>
                    <option value="Platinum Lounge">Platinum Lounge</option>
                </select>

                <textarea
                    name="message"
                    placeholder="Message"
                />

                <button type="submit">Submit</button>
            </form>
        </section>
    );
}
