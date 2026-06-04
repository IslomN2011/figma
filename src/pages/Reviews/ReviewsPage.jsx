import React from 'react';
import './ReviewsPage.css';
import HomeworkBlock from "../../components/HomeworkBlock";
// Har bir sharh kartasi uchun alohida kichik komponent
const ReviewCard = ({ name, date, comment }) => {
  return (
    <div className="review-card">
      {/* Profil va ijobiy belgi */}
      <div className="card-header">
        <div className="user-info">
          <div className="avatar-placeholder">👤</div>
          <div>
            <h4 className="user-name">{name}</h4>
            <span className="review-date">{date}</span>
          </div>
        </div>
        <div className="status-positive">
          <span>Positive</span>
          <span className="emoji-smile">😊</span>
        </div>
      </div>

      <hr className="divider" />

      {/* Reyting ko'rsatkichlari */}
      <div className="rating-section">
        <h4 className="main-rating">Rating: 5 out of 5 ⭐⭐⭐⭐⭐</h4>
        <div className="rating-grid">
          <p><strong>Quality:</strong> 5 ⭐⭐⭐⭐⭐</p>
          <p><strong>Price:</strong> 4 ⭐⭐⭐⭐☆</p>
          <p><strong>Support:</strong> 3 ⭐⭐⭐☆☆</p>
          <p><strong>Deadline:</strong> 5 ⭐⭐⭐⭐⭐</p>
        </div>
      </div>

      {/* Foydalanuvchi matni */}
      <p className="review-text">{comment}</p>

      {/* Plyus va minuslar bloki */}
      <div className="pros-cons-box">
        <h5>Pros and Cons</h5>
        <ul className="pros-cons-list">
          <li className="pro">➕ Click rate metric for each keyword</li>
          <li className="pro">➕ Content gap analysis</li>
          <li className="pro">➕ Best link database I've used</li>
          <li className="con">➖ URL rating</li>
          <li className="con">➖ New and lost referring domains links is a bit confusing as well</li>
        </ul>
      </div>
    </div>
  );
};

// Asosiy sahifa komponenti
const ReviewsPage = () => {
  const sampleComment = "I hired 3 different experts so far and they all did a great job. They all finished the assignments on time with high quality. They are online most of the time and answer any questions right away! I also like the answer Centre as they are ready to help with any issue at anytime.";

  return (
    <div className="reviews-page-container">
      {/* Bosh sarlavha */}
      <h1 className="page-title">Reviews</h1>

      {/* Birinchi matnli qism */}
      <div className="text-section">
        <h3>Some header</h3>
        <p>I was seven years old when my then best friend went missing. This was a time before the internet was mainstream, before smartphones, and before the world became a global village. Back then, communities were much more close-knit, and the disappearance of a child sent shockwaves through my little town.</p>
        <p>I was the last person to have seen my friend, too. We were playing ball in the park in the afternoon. That was our time. We had to be home before dark and do our homework, and in November, you bet the evening crept up fast. It was my ball, and so I took it home.</p>
        
        <h3>Some header 2</h3>
        <p>I remember speaking to the police. At that age, you aren't really aware of much. You do what's asked of you. I was no exception. I answered every question the man with the badge asked me, and, strangely, I don't think I was afraid at all. If anything, I was curious about when they would find my friend.</p>
      </div>

      {/* Sharhlar ro'yxati */}
      <div className="reviews-list">
        <ReviewCard name="Miranda C." date="10.14.2021" comment={sampleComment} />
        <ReviewCard name="Miranda C." date="10.14.2021" comment={sampleComment} />
      </div>

      {/* Pagination (Sahifalash) */}
      <div className="pagination">
        <button className="pag-arrow">⟨</button>
        <button className="pag-num">1</button>
        <button className="pag-num active">2</button>
        <button className="pag-num">3</button>
        <button className="pag-num">4</button>
        <span className="pag-dots">...</span>
        <button className="pag-num">8</button>
        <button className="pag-arrow">⟩</button>
      </div>

      {/* Pastki matnli qism */}
      <div className="text-section bottom-section">
        <h3>Some header</h3>
        <p>I was seven years old when my then best friend went missing. This was a time before the internet was mainstream, before smartphones, and before the world became a global village. Back then, communities were much more close-knit, and the disappearance of a child sent shockwaves through my little town.</p>
        <p>I was the last person to have seen my friend, too. We were playing ball in the park in the afternoon. That was our time. We had to be home before dark and do our homework, and in November, you bet the evening crept up fast. It was my ball, and so I took it home.</p>
      </div>
        <HomeworkBlock/>
    </div>
  );
};

export default ReviewsPage;
