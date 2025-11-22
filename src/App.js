import { useEffect, useState } from 'react';
import './App.css';
import SingleCard from './components/SingleCard';

const cardImages = [
  {"src": "/img/camera.jpg", matched:false},
  {"src": "/img/cards.jpg", matched:false},
  {"src": "/img/cocacola.jpg", matched:false},
  {"src": "/img/mirrorball.jpg", matched:false},
  {"src": "/img/poststamp.jpg", matched:false},
  {"src": "/img/vinly.jpg", matched:false}
]

function App() {
  const [cards, setCards]= useState([])
  const [turns, setturn]= useState(0)
  const [choiceOne, setChoiceOne]= useState(null)
  const [choiceTwo, setChoiceTwo]= useState(null)
  const [disabled,setDisabled]=useState(false)

  //shuffle Cards
  const shuffleCards= () =>{
    const shuffledCards = [...cardImages, ...cardImages] //so 12 cards in total
      .sort(() => Math.random() - 0.5)
      .map((card) => ({...card, id:Math.random()}))

      setChoiceOne(null)
      setChoiceTwo(null)
      setCards(shuffledCards)
      setturn(0)
  }


  const handleChoice = (card) =>{
    choiceOne ? setChoiceTwo(card): setChoiceOne(card)
  }

  useEffect(() => {
    if(choiceOne && choiceTwo){
      setDisabled(true)

      if(choiceOne.src===choiceTwo.src){
        setCards(prevCards => {
          return prevCards.map(card => {
            if(card.src===choiceOne.src){
              return {...card, matched:true}
            }else{
              return card
            }
          })
        })
        resetTurns()
      }else{

        setTimeout(() =>resetTurns(),1000)
      }
    }
  }, [choiceOne, choiceTwo])

  console.log(cards)

  const resetTurns = () => {
    setChoiceOne(null)
    setChoiceTwo(null)
    setturn(prevTurns => prevTurns+1)
    setDisabled(false)
  }

  useEffect(() => {
    shuffleCards()
  }, [])

  return (
    <div className="App">
      <h1>Memory Game</h1>
      <button onClick={shuffleCards}>New Game</button>

      <div className='card-grid'>
        {cards.map(card =>(
          <SingleCard 
            key={card.id}  
            card={card}
            handleChoice={handleChoice}
            flipped={card === choiceOne || card===choiceTwo || card.matched}
            disabled={disabled}
          />
        ))}
      </div>
      <p>Turn:{turns}</p>
    </div>
  );
}

export default App;
