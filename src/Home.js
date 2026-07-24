import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate hook
import { FaArrowRight } from "react-icons/fa"; // Import the arrow icon from react-icons
import "./Home.css";

function Home() {
    const navigate = useNavigate(); // Initialize the navigate function

    const handleStartClick = () => {
        navigate("/login"); // Navigate to the /artist page
    };

    return(
        <div className="home">
            <header className="home-header">
                <h1><i>MY ART GALLERY</i></h1>
            </header>
            <section className="home-content">
                <h2><b>Welcome To My Art Gallery</b></h2>
                <p>We are dedicated to providing the best art to our users.</p>
                {/* Start button with arrow */}
                <button className="start-button" onClick={handleStartClick}>
                    Start <FaArrowRight size={20} />
                </button>
            </section>
        </div>
    );
}

export default Home;