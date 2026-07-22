import React from 'react'

const Card = ({card, onClick}) => {
  return (
    <div className={` card ${card.isFlippped ? "flipped" : ""}`} onClick={()=>onclick(card)}>
    <div className="card-front">?</div>
        <div className="card-back">{card.value}</div>
    </div>
  )
}

export default Card