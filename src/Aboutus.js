import React from 'react';
import "./Aboutus.css";
import { FaTwitter,FaLinkedin, FaInstagram } from 'react-icons/fa';
const handleClick = (platform) => {
    // Open the respective social media URL when an icon is clicked
    if (platform === 'twitter') {
        window.open('https://twitter.com', '_blank');
    } else if (platform === 'instagram') {
        window.open('https://instagram.com', '_blank');
    } else if (platform === 'linkedin') {
        window.open('https://linkedin.com', '_blank');
    }
};
function About () {
    return(
        <div className="about">
            <div className="about-header">
                <h1>About Us</h1>
                <p><i>
                    Welcome to our website! We are dedicated to delivering 
                    services and products to our users.
                    Our team works passionately to ensure 
                    the users satisfaction and innovation in the project.</i>
                </p>
            </div>
            <div className="about-logo">
                <img src="https://tse3.mm.bing.net/th?id=OIP.DWj3n3eu80VkfhwFGs4pkAHaFj&pid=Api&P=0&h=180" alt=""/>
            </div>
            <FaTwitter size={30} color="blue" onClick={() => handleClick('twitter')}/>
            <FaInstagram size={30} color="darkpink" onClick={() => handleClick('instagram')}/>
            <FaLinkedin size={30} color="darkblue" onClick={() => handleClick('linkedin')}/>
        </div>
     
    );
}
export default About;