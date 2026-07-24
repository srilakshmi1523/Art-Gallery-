import React, { useState } from 'react';
import Card from './Card';

const cardData = [
  {
    title: "Digital Photography",
    image: "https://doncorgi.com/wp-content/uploads/2023/07/02_Digital-Photography-by-Iurie-Belegurschi.jpg",
    description: "Digital photography captures high-quality images using sensors, offering instant editing and creative flexibility.",
    images: [
      "https://images.template.net/wp-content/uploads/2015/10/05193312/Clouds-Digital-Art-HDR-Photography.jpg?width=480",
      "https://images.template.net/wp-content/uploads/2015/10/05193318/Animal-Beach-Digital-Art-Photography.jpg?width=480",
      "https://images.template.net/wp-content/uploads/2015/10/05193409/Freedon-Digital-Art-Photography.jpg?width=480"
    ] // Additional images to show in modal
  },
  {
    title: "VR Painting",
    image: "https://www.architecturelab.net/wp-content/uploads/2021/11/11-747x420.jpg",
    description: "Ever since Virtual Reality (VR) gained immense popularity, the digital art industry started using this technology to create a new art style for the audience.",
    images: [
      "https://tse1.mm.bing.net/th?id=OIP.gmQu4FLCEDZ9yJa8rGiX9AHaEk&pid=Api&P=0&h=180",
      "https://tse1.mm.bing.net/th?id=OIP.vzfII8j-nLr-O4WiZkG1NAHaD4&pid=Api&P=0&h=180",
      "https://tse4.mm.bing.net/th?id=OIP.o71xyvCdikbRy0OuBT20IAHaEK&pid=Api&P=0&h=180"
    ] // Additional images to show in modal
  },
  {
    title: "Pixel Art",
    image: "https://www.architecturelab.net/wp-content/uploads/2021/11/4-607x420.jpg",
    description: "Pixel art is a form of digital art created by arranging individual pixels to form images with a retro, blocky aesthetic.",
    images: [
      "https://tse3.mm.bing.net/th?id=OIP.edrt24NGHvQtWFJuoM28xQHaFu&pid=Api&P=0&h=180",
      "https://tse2.mm.bing.net/th?id=OIP.ShnioLzDf3N2YdTav0By4wHaEK&pid=Api&P=0&h=180",
      "https://tse4.mm.bing.net/th?id=OIP.62xeoQXo45m1_GPXu9PsHgHaFK&pid=Api&P=0&h=180"
    ] 
  },
  {
    title: "Algorithmic Art",
    image: "https://tse3.mm.bing.net/th?id=OIP.IpdxwtnzfarIhfhKA8-SnAHaFN&pid=Api&P=0&h=180",
    description: "Algorithmic art is created using mathematical algorithms and computational processes to generate visually unique designs.",
    images:[
      "https://tse1.mm.bing.net/th?id=OIP.GKH0xpYTzPRMNTJavlCL7wAAAA&pid=Api&P=0&h=180",
      "https://tse2.mm.bing.net/th?id=OIP.9qJobuIaivaUZEnFAy8nngHaHa&pid=Api&P=0&h=180",
      "https://tse2.mm.bing.net/th?id=OIP.5dgcrd0BXtvO2RuGfCy4mwHaFj&pid=Api&P=0&h=180"
    ]
  },
  {
    title: "Animation",
    image: "https://doncorgi.com/wp-content/uploads/2023/07/08_Secret-of-Kells-movie-2d-digital-animation.jpg",
    description: "Animation art brings static images to life through the sequential movement of drawings or objects, creating the illusion of motion.",
    images:[
      "https://tse4.mm.bing.net/th?id=OIP.XosphuU0tiVhSLNu3AGE0gHaFT&pid=Api&P=0&h=180",
      "https://tse1.mm.bing.net/th?id=OIP.wl_L9cD0LVFW7G54wl_O_QHaEK&pid=Api&P=0&h=180",
      "https://tse2.mm.bing.net/th?id=OIP.I2EhLui_rrlhR185QsRU3AHaEK&pid=Api&P=0&h=180"
    ]
  },
  {
    title: "Digital Photo Painting",
    image: "https://tse3.mm.bing.net/th?id=OIP.uoi_wZ-uLA-JUyppUcK2jAHaEK&pid=Api&P=0&h=180",
    description: "Digital photo painting transforms photographs into painted artworks using digital tools and techniques for a creative, artistic effect.",
    images:[
      "https://tse4.mm.bing.net/th?id=OIP.d1jhYhaWjLirKAklboBhIQHaE8&pid=Api&P=0&h=180",
      "https://tse3.mm.bing.net/th?id=OIP.rXLjYy83IWcEyfPPKxx-nAHaDt&pid=Api&P=0&h=180",
      "https://tse4.mm.bing.net/th?id=OIP.dC7fCuNbJX13Eh83PPuKQAHaEK&pid=Api&P=0&h=180"
    ]
  },
  {
    title:"Digital Collage",
    image: "https://tse3.mm.bing.net/th?id=OIP.81MBpvzPZhiyBiObXTjKrgHaE8&pid=Api&P=0&h=180",
    description:"Digital collage combines various digital elements like images, textures, and graphics to create a unified, artistic composition.",
    images:[
      "https://tse2.mm.bing.net/th?id=OIP.ajXmWm6x25P5JS9r9ERqHwHaEo&pid=Api&P=0&h=180",
      "https://tse4.mm.bing.net/th?id=OIP.XC5epNyvchIRSYj2xdK-FwHaI6&pid=Api&P=0&h=180",
      "https://tse3.mm.bing.net/th?id=OIP.IvWzFm4gXofd09MFmuw-sgHaKe&pid=Api&P=0&h=180"
    ]
  },
  {
    title:"Vector Art",
    image: "https://www.andysowards.com/blog/assets/time-travel-vector-art-full.jpeg",
    description:"Vector art in a single line,but it can be done using a technique known as continuous line drawing.Where the entire illustration is made with a single, unbroken line..",
    images:[
      "https://tse3.mm.bing.net/th?id=OIP.R3krLgIB5wZ-yiT5Yc6icgHaFP&pid=Api&P=0&h=180",
      "https://tse1.mm.bing.net/th?id=OIP.MnTexrdsJrQ5jUyQhfLwPwHaEJ&pid=Api&P=0&h=180",
      "https://www.vandelaydesign.com/wp-content/uploads/mountains.jpg"
    ]
  },
  {
    title:"Ancient Art",
    image: "https://latenightportrait.com/wp-content/uploads/2023/03/GettyImages-895510788-09eac5974ad34f608adfd572fe855d64_1250x-960x637.jpg",
    description:"Ancient Art means any artwork created around 30,000 B.C.E. to 400 A.D. Made during the ancient civilizations of China, India, Mesopotamia, Persia, Palestine, Egypt, Greece, and Rome.",
    images:[
      "https://tse4.mm.bing.net/th?id=OIP.Mqko4NeL5vBFdargWnsbsgHaEK&pid=Api&P=0&h=180",
      "https://tse4.mm.bing.net/th?id=OIP.7848wOBM2ATOyDLEDnr_qwAAAA&pid=Api&P=0&h=180",
      "https://tse4.mm.bing.net/th?id=OIP.CjWTHhY_DpCyfDtbRp073AHaEp&pid=Api&P=0&h=180"
    ]
  },
  {
    title:"Folk Art",
    image: "https://latenightportrait.com/wp-content/uploads/2023/03/Screenshot_2023-03-20_113022_1250x-960x648.png",
    description:"Ancient Art means any artwork created around 30,000 B.C.E. to 400 A.D. Made during the ancient civilizations of China, India, Mesopotamia, Persia, Palestine, Egypt, Greece, and Rome.",
    images:[
      "https://tse2.mm.bing.net/th?id=OIP.Ln_mnFAMRPCzGN_KE_jbmAHaFh&pid=Api&P=0&h=180",
      "https://tse1.mm.bing.net/th?id=OIP.QF-sFv2duSDTOGVSWCZ06gHaFf&pid=Api&P=0&h=180",
      "https://tse1.mm.bing.net/th?id=OIP.Yso7nXebutu6JsL9u906hwHaFW&pid=Api&P=0&h=180"
    ]
  },
  {
    title:"Installation Art",
    image: "https://d2jv9003bew7ag.cloudfront.net/uploads/Audiovisual-installation-titled-Daydream-V.2-created-by-Nonotak-Studio.jpg",
    description:"Installation Art is a type of art where its components are constructed and installed rather than painted on a canvas. It’s a large-scale art, often requiring the use of a studio or a gallery.",
    images:[
      "https://hative.com/wp-content/uploads/2014/05/installation-art/6-installation-art.jpg",
      "https://tse3.mm.bing.net/th?id=OIP.lAZXn72BPOoIULPvQJ8YHwHaFj&pid=Api&P=0&h=180",
      "https://tse4.mm.bing.net/th?id=OIP.Ga6prlNtqkjM9nyzbACfzwHaDz&pid=Api&P=0&h=180"
    ]
  },
  // Add other categories similarly...
];

function Categories() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  
  const handleExploreMoreClick = (images) => {
    // Open the modal and show the additional images for the clicked card
    setModalImages(images);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalImages([]);
  };

  return (
    <div className="card-list">
      {cardData.map((card, index) => (
        <div className="card" key={index}>
          <Card 
            title={card.title} 
            image={card.image} 
            description={
              <>
                {card.description}
                <button 
                  className="explore-more" 
                  onClick={() => handleExploreMoreClick(card.images)}
                >
                  Explore More
                </button>
              </>
            } 
          />
        </div>
      ))}
      
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal}>X</button>
            <h2>Example Images</h2>
            <div className="modal-images">
              {modalImages.map((image, index) => (
                <img key={index} src={image} alt={`Explore More ${index}`} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Categories;

