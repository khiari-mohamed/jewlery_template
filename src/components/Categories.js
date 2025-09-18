import React from 'react';
import '../styles/Categories.css';

const Categories = () => {
  return (
    <section className="categories">
      <div className="categories-grid">
        {/* Row 1 */}
        <div className="category-block image-block">
          <img src="/images/home1.webp" alt="Rings Collection" />
        </div>
        <div className="category-block text-block">
          <h3>Just Launched</h3>
          <button className="category-btn">VIEW DETAILS →</button>
        </div>
        <div className="category-block image-block">
          <img src="/images/home2.webp" alt="Gold Ring" />
        </div>
        <div className="category-block text-block">
          <h3>Best Summer Sale</h3>
          <button className="category-btn">VIEW DETAILS →</button>
        </div>
        
        {/* Row 2 */}
        <div className="category-block text-block">
          <h3>Necklaces</h3>
          <button className="category-btn">VIEW DETAILS →</button>
        </div>
        <div className="category-block image-block">
          <img src="/images/home-3.webp" alt="Necklace on Person" />
        </div>
        <div className="category-block text-block">
          <h3>Diamond Chain</h3>
          <button className="category-btn">VIEW DETAILS →</button>
        </div>
        <div className="category-block image-block">
          <img src="/images/home-4.webp" alt="Diamond Necklace" />
        </div>
      </div>
    </section>
  );
};

export default Categories;