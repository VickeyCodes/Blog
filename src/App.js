import React, { useState, useMemo } from 'react';
import BlogCard from './components/BlogCard';
import SearchBox from './components/SearchBox';
import FilterButtons from './components/FilterButtons';
import Pagination from './components/Pagination';
import AnimatedBackground from './components/AnimatedBackground';
import { mockBlogPosts } from './data/mockData';

const POSTS_PER_PAGE = 6;

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter posts based on search term and category
  const filteredPosts = useMemo(() => {
    return mockBlogPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(startIndex, endIndex);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="App">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Header */}
      <header className="header">
        <div className="container">
          <h1>TECLOG Blog</h1>
          <p>Sharing thoughts on Technology, Travel, and Food</p>
        </div>
      </header>

      {/* Controls Section */}
      <section className="controls">
        <div className="container">
          <div className="controls-container">
            <SearchBox 
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
            />
            <FilterButtons 
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {currentPosts.length > 0 ? (
            <>
              <div className="blog-grid">
                {currentPosts.map(post => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
              
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  totalPosts={filteredPosts.length}
                  postsPerPage={POSTS_PER_PAGE}
                />
              )}
            </>
          ) : (
            <div className="no-results">
              <h3>No posts found</h3>
              <p>Try adjusting your search terms or category filter.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
