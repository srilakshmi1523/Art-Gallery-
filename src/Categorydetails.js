import React from 'react';
import { useParams } from 'react-router-dom';
import Card from './Card';
const cardData = [
  {
    id: 1,
    title: "Digital Photography",
    image: "https://doncorgi.com/wp-content/uploads/2023/07/02_Digital-Photography-by-Iurie-Belegurschi.jpg",
    description: "Digital photography captures high-quality images using sensors, offering instant editing and creative flexibility.",
    examples: [
      {
        title: "Portrait Photography",
        image: "https://example.com/portrait.jpg",
        description: "Capturing the personality and emotion of a person or group."
      },
      {
        title: "Landscape Photography",
        image: "https://example.com/landscape.jpg",
        description: "Showcasing the beauty of natural and urban environments."
      },
      {
        title: "Macro Photography",
        image: "https://example.com/macro.jpg",
        description: "Focusing on small subjects to highlight intricate details."
      }
    ]
  },
  {
    id: 2,
    title: "2D Digital Painting",
    image: "https://www.architecturelab.net/wp-content/uploads/2021/11/Types-Of-Digital-Art-2-630x420.jpg",
    description: "2D digital painting uses digital tools to create vibrant, flat artworks with depth and precision.",
    examples: [
      {
        title: "Concept Art",
        image: "https://example.com/concept.jpg",
        description: "Creating preliminary designs for characters, environments, and more."
      },
      {
        title: "Character Design",
        image: "https://example.com/character.jpg",
        description: "Designing unique characters for games, films, or stories."
      },
      {
        title: "Background Painting",
        image: "https://example.com/background.jpg",
        description: "Crafting detailed backgrounds to complement visual narratives."
      }
    ]
  }
];

function CategoryDetails() {
  const { id } = useParams();
  const category = cardData.find((item) => item.id === parseInt(id));

  return (
    <div className="category-details">
      {category ? (
        <>
          <h1>{category.title}</h1>
          <img src={category.image} alt={category.title} />
          <p>{category.description}</p>
          <h2>Examples</h2>
          <div className="examples">
            {category.examples.map((example, i) => (
              <div className="example" key={i}>
                <img src={example.image} alt={example.title} />
                <h3>{example.title}</h3>
                <p>{example.description}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p>Category not found.</p>
      )}
    </div>
  );
}

export default CategoryDetails;
