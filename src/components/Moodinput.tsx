import React from 'react'
import { Input } from './ui/input'
import { Button} from './ui/button'

 type Props={
    mood: string;
    setMood: (mood: string) => void;
    disabled: boolean;
    onGenerate:()=>void;
  }
const Moodinput = ({mood,setMood,onGenerate,disabled}:Props) => {
 
  return (
   <> <Input
      placeholder='Enter Your Mood'
      value={mood}
      onChange={(e)=>setMood(e.target.value)}
      disabled={disabled}
      />
    
    <Button className='w-full
    '
    disabled={disabled}
    onClick={onGenerate}>
      Generate Mood Mail
    </Button>

   </>
     
  )
}

export default Moodinput
