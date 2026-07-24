import React, { useState, useEffect } from 'react';
import './Blog.css'; // Importing the CSS for styling

function Blog() {
    // Sample blog posts (replace this with data from an API or JSON file if necessary)
    const [posts, setPosts] = useState([
        {
            id: 1,
            title: "The Evolution of Art in the 21st Century",
            content: "Art has transformed immensely in the 21st century, with new technologies and styles pushing the boundaries of traditional art forms.",
            image: "https://tse2.mm.bing.net/th?id=OIP.Jgz2HdbIshROBsEDzbxT9AHaEK&pid=Api&P=0&h=180",
           
        },
        {
            id: 2,
            title: "The Beauty of Abstract Art",
            content: "Abstract art challenges the norms and offers a new perspective, inviting the viewer to find meaning beyond the obvious.",
            image: "https://tse3.mm.bing.net/th?id=OIP.Lcyx85dE6EOdPZIcjRu_VAHaEK&pid=Api&P=0&h=180",
           
        },
        {
            id: 3,
            title: "Famous Artists of the 20th Century",
            content: "The 20th century saw the rise of iconic artists whose works continue to influence the art world to this day.",
            image: "https://static.stacker.com/s3fs-public/styles/properly_sized_image/s3/InfluentialArtists11StanLeeWUO4.png",
           
        },
    ]);

    return (
        <div className="blog-container">
            <h1>Art Gallery Blog</h1>
            <div className="blog-posts">
                {posts.map((post) => (
                    <div className="blog-post" key={post.id}>
                        <img src={post.image} alt={post.title} className="blog-image" />
                        <h2>{post.title}</h2>
                        
                        <p>{post.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Blog;