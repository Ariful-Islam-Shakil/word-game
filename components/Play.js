import { useRepo } from '@/context/RepoContext'
import React, { useState } from 'react'
import { isWordCorrect } from '@/lib/word_check';

const Play = () => {
    const {player1Session, setPlayer1Session, player2Session, setPlayer2Session, words, setWords} = useRepo();
    const [word, setWord] = useState('');
    const [playing, setPlaying] = useState(false);
    const [wordMessage, setWordMessage] = useState('');


const isValid = async (word) => {
  try {
    console.log("Checking word:", word); // Log the word being checked
    const response = await isWordCorrect(word);
    console.log("API response:", response);  // Log the response from API

    if (!response) {
      console.log("Word not found or API call failed");
      setWordMessage("Word not found or API call failed");
      return false;  // Word is not valid
    }

    // Check if the word length is less than 3 or if the word already exists
    if (word.length < 3 || words.includes(word)) {
      console.log("Word length is small or already exists:", word);
      setWordMessage("Word length is small or already exists");
      return false;
    }

    // If words array is not empty, check the last word's last letter
    if (words.length > 0) {
      const last_word = words[words.length - 1];  // Get the last word in the array
      if (word[0] !== last_word[last_word.length - 1]) {
        console.log("First letter doesn't match the last letter of the previous word:", word);
        setWordMessage("First letter doesn't match the last letter of the previous word");
        return false;
      }
    }

    // If all checks pass, return true
    console.log("Word is valid:", word);
    setWordMessage("Word is valid");
    return true;

  } catch (e) {
    console.error("Error in isValid:", e);
    setWordMessage("Unknown error");
    return false;
  }
};

    const handlePlayer1Submit = async  ()=>{
      setPlayer2Session({
        ...player2Session,
        turn:true
      });
      if(!(await isValid(word))){
        setPlayer1Session({
          ...player1Session,
          turn: false,
          mistake: (player1Session.mistake || 0) + 1
        })
        setWord('') 
      }
      else{
        setWords(prev => [...prev, word]);
        setWord('')
        setPlayer1Session({
          ...player1Session,
          turn:false,
          point:(player1Session.point || 0) + 1
        });
      }
    };

    
    const handlePlayer2Submit = async ()=>{
      setPlayer1Session({
        ...player1Session,
        turn:true
      });
      if(!(await isValid(word))){
        setPlayer2Session({
          ...player2Session,
          turn: false,
          mistake: (player2Session.mistake || 0) + 1
        })
        setWord('') 
      }
      else{
        setWords(prev=>[...prev, word]);
        setWord('')
        setPlayer2Session({
          ...player2Session,
          turn:false,
          point:(player2Session.point || 0)+1
        });
      }
 
    };
  return (
    <div>
      <div className='border-8 p-5 bg-green-400'>
        <div className='p-2'>
          Player A :  
          <input 
          className='border-2 p-0.5 bg-green-500 text-blue-900'
          placeholder='Enter first palyer'
          onChange={(e)=>(setPlayer1Session(
            {...player1Session,
              'name' : e.target.value}
            ))}
            disabled = {playing}
            />
        </div>
        
        <div className='p-2'>
          Player B :
          <input 
          className='border-2 p-0.5 bg-green-500 text-blue-900'
          placeholder='Enter first palyer'
          onChange={(e)=>(setPlayer2Session(
            {...player2Session,
              'name' : e.target.value}
            ))}
            disabled = {playing}
            />
        </div>
        <button 
        className='border-2 rounded-2xl p-2 bg-green-950 w-full hover:cursor-pointer'
        onClick={()=>(setPlaying(!playing))}
        hidden = {!player1Session.name || !player2Session.name}
        >
          {playing?
          "Stop Playing...":"Start Playing..."
        }
        </button>


      </div>
      {/* Playing game */}

      

      <div className='flex bg-green-900 w-full' hidden={!playing}>

        <div className='border-8 p-7 w-full'>
          <div className='border-4 border-red-400 p-2'>Player 1: {player1Session.name}</div>
          
          <div hidden={!player1Session.turn}>
            <input
            className='border-2 border-blue-500 text-black p-2 mt-2' 
            type='text'
            disabled = {player2Session.turn}
            onChange={(e)=>(setWord(e.target.value))}
            placeholder='Enter your word'
            value={word}
            
            />
            <button
            className='border-2 rounded-2xl px-2 py-1 bg-green-950 mt-5 hover:cursor-pointer'
            onClick={(e)=>(handlePlayer1Submit(e))}
            >
              submit
            </button> 
          </div>

          <div className='border-2 mt-2 bg-amber-100 text-blue-900 px-2'>
            Total points: {player1Session.point} <br/>
            Total mistakes: {player1Session.mistake}
            

          </div>

        </div>

        <div className='border-8 p-7 w-full'>
          <h1 className='border-4 border-red-400 p-2' >Player 2: {player2Session.name}</h1>
          <div hidden={!player2Session.turn}>
            <input
            className='border-2 border-blue-500 text-black p-2 mt-2' 
            type='text'
            disabled = {player1Session.turn}
            onChange={(e)=>(setWord(e.target.value))}
            placeholder='Enter your word'
            value={word}
            />
            <button
            className='border-2 rounded-2xl px-2 py-1 bg-green-950 mt-5 hover:cursor-pointer'
            onClick={(e)=>(handlePlayer2Submit(e))}
            >
              submit
            </button> 
          </div>

          <div className='border-2 mt-2 bg-amber-100 text-blue-900 px-2'>
            Total points: {player2Session.point}<br/>
            Total mistakes: {player2Session.mistake}

          </div>

        </div>
      </div>
        <div className='border-2 bg-blue-400 text-black p-2 text-center'>
          {wordMessage || "Welcome to word game"}
        </div>

      <div className='p-4'>
        <h2 className='font-semibold mb-2 text-white'>Words:</h2>
        <ul className='list-disc pl-6 text-white'>
          {words?.map((w, i) => <li key={i}>{w}</li>)}
        </ul>
      </div>
    </div>
  )
}

export default Play