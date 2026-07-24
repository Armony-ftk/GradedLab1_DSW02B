import React from 'react'

function ClassCard({id, name, trainer, slots, bookClass}) {
  return (
    <div>
        <p>Class: {name}</p>
        <p>Trainer: {trainer}</p>
        <p>Available slots: {slots}</p>
        {slots > 0 ? <button onClick={() => bookClass(id)}>BOOK</button>: <p>Fully Booked!</p>}
    </div>
  )
}

export default ClassCard