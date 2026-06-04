import React from 'react';
import './PromoPage.css';
import Banner from '../Banner/Banner';

const PromoPage = () => {
  // Promo kodlar ma'lumotlari
  const promoCodes = [
    {
      id: 1,
      code: 'ps21sb',
      discount: '30% OFF',
      title: 'Studybay Promo Code: Extra 30% Off Store-Wide',
      description: 'We use anti-plagiarism software to ensure you get high-quality, unique papers. We offer a limited warranty, including'
    },
    {
      id: 2,
      code: 'start10',
      discount: '30% OFF',
      title: 'Studybay Promo Code: Extra 30% Off Store-Wide',
      description: 'We use anti-plagiarism software to ensure you get high-quality, unique papers. We offer a limited warranty, including'
    },
    {
      id: 3,
      code: 'fdbc21',
      discount: '30% OFF',
      title: 'Studybay Promo Code: Extra 30% Off Store-Wide',
      description: 'We use anti-plagiarism software to ensure you get high-quality, unique papers. We offer a limited warranty, including'
    }
  ];

  // Promo kodni nusxalash funksiyasi
  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    alert(`Promo code "${code}" copied to clipboard!`);
  };

  return (
    <div className="promo-page">
      <div className="promo-container">
        {/* Main Heading */}
        <h1 className="promo-title">Promo Codes</h1>

        {/* First Text Section */}
        <section className="text-section">
          <h2 className="section-header">Some header</h2>
          <p className="text-paragraph">
            I was seven years old when my then best friend went missing. This was a time before the internet was mainstream, 
            before smartphones, and before the world became a global village. Back then, communities were much more close-knit, 
            and the disappearance of a child sent shockwaves through my little town.
          </p>
          <p className="text-paragraph">
            I was the last person to have seen my friend, too. We were playing ball in the park in the afternoon. That was our time. 
            We had to be home before dark and do our homework, and in November, you bet the evening crept up fast. It was my ball, 
            and so I took it home.
          </p>
        </section>

        {/* Promo Codes Cards */}
        <div className="promo-cards-wrapper">
          {promoCodes.map((promo) => (
            <div key={promo.id} className="promo-card">
              <div className="promo-card-left">
                <div className="studybay-logo">
                  <span className="logo-text">Studybay</span>
                </div>
              </div>
              
              <div className="promo-card-center">
                <h3 className="promo-discount">{promo.discount}</h3>
                <h4 className="promo-title-text">{promo.title}</h4>
                <p className="promo-description">{promo.description}</p>
              </div>

              <div className="promo-card-right">
                <div className="code-box">
                  <span className="code-text">{promo.code}</span>
                </div>
                <button 
                  className="use-promo-btn"
                  onClick={() => handleCopyCode(promo.code)}
                >
                  Use Promo Code
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Second Text Section */}
        <section className="text-section">
          <h2 className="section-header">Some header 2</h2>
          <p className="text-paragraph">
            I remember speaking to the police. At that age, you aren't really aware of much. You do what's asked of you. 
            I was no exception. I answered every question the man with the badge asked me, and, strangely, I don't think 
            I was afraid at all. If anything, I was curious about when they would find my friend.
          </p>
        </section>
      </div>

      <Banner />


    </div>
  );
};

export default PromoPage;