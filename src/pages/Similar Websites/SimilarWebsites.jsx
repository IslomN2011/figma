import HomeworkBlock from "../../components/HomeworkBlock";
// O'rtaga "assets" so'zini qo'shing:
import Similar from "../../assets/png/rasim-Similar.png"; 

import './SimilarWebsites.css'; // CSS faylini ulash

const SimilarWebsites = () => {
  return (
    <div className="similar-websites-container">
      {/* Katta bosh sarlavha */}
      <h1 className="main-title">Similar Websites</h1>

      {/* Markaziy rasm (Telefon ushlab turgan odamlar) */}
      <div className="hero-image-wrapper">
        <img 
          src={Similar} 
          alt="People using smartphones" 
          className="hero-image"
        />
      </div>

      {/* Matnlar qismi */}
      <div className="text-content">
        <p className="paragraph">
          I was seven years old when my then best friend went missing. This was a time before the internet was 
          mainstream, before smartphones, and before the world became a global village. Back then, communities were 
          much more close-knit, and the disappearance of a child sent shockwaves through my little town.
        </p>
        
        <p className="paragraph">
          I was the last person to have seen my friend, too. We were playing ball in the park in the afternoon. That was 
          our time. We had to be home before dark and do our homework, and in November, you bet the evening crept 
          up fast. It was my ball, and so I took it home.
        </p>

        {/* Kichik sarlavha */}
        <h3 className="section-header">Some header</h3>

        <p className="paragraph">
          I remember speaking to the police. At that age, you aren't really aware of much. You do what's asked of you. I 
          was no exception. I answered every question the man with the badge asked me, and, strangely, I don't think I 
          was afraid at all. If anything, I was curious about when they would find my friend.
        </p>
      </div>
      <HomeworkBlock/>
    </div>
    
  );
};

export default SimilarWebsites;
