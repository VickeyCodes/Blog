import React from 'react';

const BlogCard = ({ post }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleCardClick = () => {
    // In a real application, this would navigate to the full post
    console.log(`Clicked on post: ${post.title}`);
  };

  return (
    <article className="blog-card" onClick={handleCardClick}>
      <div className="blog-card-image">
        <img 
          src={post.image} 
          alt={post.title}
          className="blog-card-img"
        />
      </div>
      
      <div className="blog-card-content">
        <span className={`blog-card-category ${post.category.toLowerCase()}`}>
          {post.category}
        </span>
        
        <h2 className="blog-card-title">{post.title}</h2>
        
        <p className="blog-card-description">{post.description}</p>
        
        <time className="blog-card-date" dateTime={post.date}>
          {formatDate(post.date)}
        </time>
      </div>
    </article>
  );
};

export default BlogCard;
