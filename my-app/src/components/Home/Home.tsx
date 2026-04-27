import React, { FC } from 'react';
import './Home.scss';

interface HomeProps { }

const Home: FC<HomeProps> = () => {
  return <div className="Home">
    <div className="hero">
      <h1>ברוכים הבאים לחנות שלנו 🛍️</h1>
      <p>כאן תמצאו מגוון מוצרים איכותיים, שירות מצוין, וחוויית קנייה נעימה במיוחד.</p>
      <p>גלשו בתפריט למעלה כדי להתחיל 🤍</p>
    </div>
  </div>
}

export default Home;
