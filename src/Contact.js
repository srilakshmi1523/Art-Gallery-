import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const [successMessage, setSuccessMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here (e.g., send data to a server)
        console.log('Form data submitted:', formData);
        setSuccessMessage('Thank you for contacting us! We will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="contact-page">
            <h1>Contact Us</h1>
            <p>We'd love to hear from you! Reach out with any questions, comments, or inquiries.</p>

            <div className="contact-info">
                <h2>Contact Information</h2>
                <p><strong>Phone:</strong> 8341832980</p>
                <p><strong>Email:</strong> contact@artgallery.com</p>
                <p><strong>Address:</strong> 123 Art Street, Creativity City, 56789</p>

                <div className="social-media">
                    <h3>Follow Us</h3>
                    <a href="https://facebook.com/artgallery" target="_blank" rel="noopener noreferrer">Facebook</a>
                    <a href="https://instagram.com/artgallery" target="_blank" rel="noopener noreferrer">Instagram</a>
                    <a href="https://twitter.com/artgallery" target="_blank" rel="noopener noreferrer">Twitter</a>
                </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
                <h2>Send Us a Message</h2>
                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Email:
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Message:
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />
                </label>

                <button type="submit">Send Message</button>
            </form>

            {successMessage && <p className="success-message">{successMessage}</p>}
        </div>
    );
};

export default Contact;