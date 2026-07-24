import React from "react";
import "./Card.css";

export default function Card({ title, image, description }) {
  return (
    <>
      <div className="card-image">
        <img src={image} alt={title} />
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      </>
  );
}