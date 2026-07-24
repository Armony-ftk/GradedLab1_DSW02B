import React from 'react'

function ClassCard({id, name, trainer, slots, bookClass}) {
      const cardStyles = {
        display: "flex",
        flexDirection: "column",
        padding: "20px",
        border: "1px solid",
        borderRadius: "8px",
        boxSizing: "border-box",
      };

      const nameStyles = {
        margin: "6px 0",
      };

  return (
    <div style={cardStyles}>
      <p style={nameStyles}>Class: {name}</p>
      <p>Trainer: {trainer}</p>
      <p>Available slots: {slots}</p>
      {slots > 0 ? (
        <button onClick={() => bookClass(id)}>BOOK</button>
      ) : (
        <p>Fully Booked!</p>
      )}
    </div>
  );
}

export default ClassCard