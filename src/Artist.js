import React, { useState } from 'react';
import './Artist.css';

function Artist() {
    // State to track which artist's description is visible
    const [hoveredArtist, setHoveredArtist] = useState(null);

    // Function to handle mouse enter and leave
    const handleMouseEnter = (artist) => {
        setHoveredArtist(artist); // Show description for the hovered artist
    };

    const handleMouseLeave = () => {
        setHoveredArtist(null); // Hide description when the mouse leaves
    };

    return (
        <div className="artist">
            <h2>Rabindranath Tagore</h2>
            <img 
                className="logo" 
                src="https://www.indiainputs.com/wp-content/uploads/2024/06/Rabindranath-Tagore.webp" 
                alt="Rabindranath Tagore"
                onMouseEnter={() => handleMouseEnter('tagore')} 
                onMouseLeave={handleMouseLeave} 
            />
            {hoveredArtist === 'tagore' && (
                <p className="text">
                    Rabindranath Tagore was also a famous artist and painter. 
                    Sure, he was the first writer outside of Europe to win the Nobel Prize in literature, 
                    but he was pretty good at painting pictures, not with his words on paper, 
                    but with actual paint. Tagore actually went on to discover his artistic voice in 
                    his sixties when he began to experiment with rhythmic lines and daring shapes.
                    Later on though, rendered with spare, strong brushstrokes, “Untitled (Self-Portrait)” 
                    offers a glimpse into his character, you’ll know what we are talking about when you take a look at it.
                </p>
            )}

            <h3>Jamini Roy</h3>
            <img 
                className="logo" 
                src="https://www.indiainputs.com/wp-content/uploads/2024/06/Jamini-Roy.webp" 
                alt="Jamini Roy"
                onMouseEnter={() => handleMouseEnter('roy')} 
                onMouseLeave={handleMouseLeave} 
            />
            {hoveredArtist === 'roy' && (
                <p className="text">
                    Jamini Roy (11 April 1887 – 24 April 1972) was an Indian painter. 
                    He was honoured by the Government of India with the award of Padma Bhushan in 1954.
                    He remains one of the most famous pupils of Abanindranath Tagore, another 
                    praised Indian artist and instructor. Roy's highly simplified, 
                    flattened-out style, and reminiscent of European modern art was 
                    influenced by the “bazaar” paintings sold at Indian temples as talismans.
                </p>
            )}

            <h4>Andy Warhol</h4>
            <img 
                className="logo" 
                src="https://tse2.mm.bing.net/th?id=OIP.sAeRQadgJOA25lHmHX3U-AHaFH&pid=Api&P=0&h=180" 
                alt="Andy Warhol"
                onMouseEnter={() => handleMouseEnter('warhol')} 
                onMouseLeave={handleMouseLeave} 
            />
            {hoveredArtist === 'warhol' && (
                <p className="text">
                    Andy Warhol was a prominent American artist and filmmaker who played a key role in the pop art movement. 
                    He worked in various mediums such as painting, silkscreening, photography, film, and sculpture. 
                    Warhol’s studio, The Factory, was a well-known gathering place for intellectuals, celebrities, and artists. 
                    He also directed films, produced music, and published books. 
                    Despite facing an assassination attempt, his influence in the art world continued to rise, 
                    with his artworks becoming prized collectibles that set records at auctions.
                </p>
            )}
            <h2>Satish Gujral</h2>
            <img 
                className="logo" 
                src="https://tse3.mm.bing.net/th?id=OIP.gaJjf4M7bAavH9GPnKzuXQHaGa&pid=Api&P=0&h=180"
                alt="Satish Gujral"
                onMouseEnter={() => handleMouseEnter('gujral')} 
                onMouseLeave={handleMouseLeave} 
            />
            {hoveredArtist === 'gujral' && (
                <p className="text">
                    Born in Jhelum in pre-partition West Punjab, Satish Gujral joined the Mayo School of Art in Lahore in 1939; 
                    and in 1944, he enrolled at the Sir J.J. School of Art in Mumbai. However, in 1947, he had to drop out of 
                    school due to a recurring illness. In 1952, Gujral got a scholarship to study at the Palacio de Bellas Artes 
                    in Mexico City. Here he apprenticed to the renowned Mexican artists Diego Rivera and David Alfaro Siqueiros. 
                    Satish Gujral went on to become one of the leading artists of post-Independent India. From 1952 to 1974, 
                    he organized shows of his art in many cities across the world including New York City, New Delhi, Montreal, 
                    Berlin and Tokyo. Gujral is known for his diversity as an artist; and he has created works in painting, 
                    graphics, mural, sculpture, architecture and interior design.
                </p>
            )}
            <h2>Abanindranath Tagore</h2>
            <img 
                className="logo" 
                src="https://tse4.mm.bing.net/th?id=OIP.T2uydu-qZetnEpDHSplhBwHaFS&pid=Api&P=0&h=180"
                alt="Abanindranath Tagore"
                onMouseEnter={() => handleMouseEnter('tagore')} 
                onMouseLeave={handleMouseLeave} 
            />
            {hoveredArtist === 'tagore' && (
                <p className="text">
                   He created art which modernized the traditional Indian art 
                   forms to counter the influence of the west, as taught in art schools under the rule of the British. 
                   Such was the success of his work that even British art institutions accepted and promoted 
                   it as Indian oriental art. Abanindranath Tagore also founded the Bengal School of Art, 
                   which originated in Bengal and flourished throughout India. The most famous work of 
                   Tagore is Bharat Mata, which depicts Bharat Mata or “Mother India” as a Hindu Goddess; 
                   and is one of the earliest visualizations of the concept. Abanindranath Tagore was is 
                   regarded as one of the most important Indian artists
                </p>
            )}
        </div>
    );
}

export default Artist;
