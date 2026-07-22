import React, { useEffect, useState } from 'react'
import GameHeader from './components/GameHeader'
import Card from './components/Card'


const cardValues =[
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
]
const App = () => {
    const [cards, setCards] = useState([])
    const [flippedCards , setFlippedCards] = useState([])
    
    const initializeGame = () =>{
        // Shuffle the cards

     const finalCards = cardValues.map((value, index)=>(
        {
            id:index,
            value,
            isFlipped : false,
            isMatched : false,
        }
    ))

    setCards(finalCards)
    }

    useEffect(() =>{
        initializeGame()
    }, [])


    const handleCardClick =({card}) =>{
        //Don't allow clicking if card is already flippes
        if (card.isFlipped || cards.isMatched){
            return   
        }
        
        const newCards = cards.map((c)=>{
            if (c.id === card.id){
                return{ ...c, isFlipped: true}
            }
            else{
                return c
            }
        })

        setCards(newCards)

        const newflippedCards = [...flippedCards , card.id]
        setFlippedCards(newflippedCards)

        if(flippedCards.length ===1){
            const firstCard = cards[flippedCards[0]]
            
            if (firstCard.value === card.value){
                alert('Match')
            }
            else{
                //flip back card 1 , card 2
                const flippedBackCard =
            }
        }
    }



  return (
    <div className='app'>
        <GameHeader score ={1} moves={2}/>
        <div className="cards-grid">
            {cards.map((card) =>(
                <Card card={card} onClick={handleCardClick}/>
            ))}
        </div>
    </div>
  )
}

export default App