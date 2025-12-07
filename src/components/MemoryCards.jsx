import React, { useState, useEffect } from 'react';

function MemoryCard({ images }) {
  const [cards, setCards] = useState([]);
  const [openedCards, setOpenedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  
  useEffect(() => {
    if (images && images.length === 6) {
      initializeCards();
    }
  }, [images]);
  
  const initializeCards = () => {
    let cardsArray = [];
    
    // Her resimden 2 kart yapılan kısım
    images.forEach((img, idx) => {
      cardsArray.push({ id: idx * 2, image: img });
      cardsArray.push({ id: idx * 2 + 1, image: img });
    });
    
    cardsArray = cardsArray.sort(() => Math.random() - 0.5);
    setCards(cardsArray);
    setOpenedCards([]);
    setMatchedCards([]);
  };
  
  const handleCardClick = (cardId) => {
    // Eğer kart zaten açıksa veya eşleşmişse veya 2'den fazla kart açıksa
    if (openedCards.includes(cardId) || matchedCards.includes(cardId) || openedCards.length >= 2) {
      return;
    }
    
    const newOpenedCards = [...openedCards, cardId];
    setOpenedCards(newOpenedCards);
    
    // 2 kart açıldığında kontrol et
    if (newOpenedCards.length === 2) {
      const [firstId, secondId] = newOpenedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);
      
      if (firstCard.image === secondCard.image) {
        // EŞLEŞTİ -> Kartları eşleşmişlere ekle
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setOpenedCards([]);
      } else {
        // EŞLEŞMEDİ -> 1 saniye sonra kapat
        setTimeout(() => {
          setOpenedCards([]);
        }, 1000);
      }
    }
  };
  
  const isCardVisible = (cardId) => {
    return openedCards.includes(cardId) || matchedCards.includes(cardId);
  };
    
  return (
    <div className="container">
      <div style={{ textAlign: 'center'}}>
        <h1 style={{marginBottom: '0px'}}>Memory Game</h1>
        <button 
          onClick={initializeCards}
          className="btn-primary"
        >
          Restart
        </button>
        <p>Matched: {matchedCards.length / 2} / 6</p>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1rem',
        maxWidth: '1000px',
        margin: '0 auto',
      }}>
        {cards.map(card => {
          const visible = isCardVisible(card.id);
          
          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id, card.image)}
              style={{
                height: '180px',
                backgroundColor: visible ? 'white' : 'gray',
                border: '2px solid #ddd',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
                transform: visible ? 'scale(0.98)' : 'scale(1)'
              }}
            >
              {visible ? (
                <img 
                  src={card.image} 
                  alt="card"
                  style={{
                    maxWidth: '90%',
                    maxHeight: '90%',
                    objectFit: 'contain'
                  }}
                />
              ) : (
                <div style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ fontSize: '3rem', color: 'white' }}>?</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MemoryCard;