import React from 'react'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
type Props={
    subject: string;
    footer: string;
    reset: () => void;
}
const Moodoutput = ({subject,footer,reset}:Props) => {
  return (
    <>
    <label className='font-bold'>Subject:</label>
    <Input readOnly value={subject}/>
    <label className='font-bold'>Footer</label>
    <Textarea readOnly value={footer}/>
    <Button className='w-full' variant='destructive' onClick={reset}>Reset</Button>
    </>
  )
}

export default Moodoutput
