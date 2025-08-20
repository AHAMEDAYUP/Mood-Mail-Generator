import Moodinput from '@/components/Moodinput'
import Moodoutput from '@/components/Moodoutput'
import React, { use, useState } from 'react'

const Home = () => {
  const [mood, setMood] = useState('')
  const [subject, setsubject] = useState('')
  const [footer, setFooter] = useState('')
  const [genereted, setGenereted] = useState(false)
  const onGenerate = () => {
    setGenereted(true)
    const moodData = mood.toLowerCase()
    if (moodData.includes('happy')) {
      setsubject('You are feeling happy!')
      setFooter('Keep smiling and spread positivity!')
    }
    else if (moodData.includes('sad')) {
      setsubject('You are feeling sad!')
      setFooter('It’s okay to feel sad sometimes. Take care of yourself!')
    }
    else if (moodData.includes('angry')) {
      setsubject('You are feeling angry!')
      setFooter('Take a deep breath and try to calm down.')
    }
    else if (moodData.includes('excited')) {
      setsubject('You are feeling excited!')
      setFooter('Enjoy the moment and embrace the excitement!')
    }
    else if (moodData.includes('nervous')) {
      setsubject('You are feeling nervous!')
      setFooter('Take a moment to breathe and relax. You got this!')
    }
    else if (moodData.includes('bored')) {
      setsubject('You are feeling bored!')
      setFooter('Try something new or revisit an old hobby!')
    }
    else if (moodData.includes('confused')) {

      setsubject('You are feeling confused!')
      setFooter('It’s okay to not have all the answers. Take your time!')
    }
    else if (moodData.includes('grateful')) {
      setsubject('You are feeling grateful!')
      setFooter('Appreciate the little things in life!')
    }
    else if (moodData.includes('relaxed')) {

      setsubject('You are feeling relaxed!')
      setFooter('Enjoy the peace and tranquility!')
    }
    else {
      setsubject('Mood not recognized!')
      setFooter('Please enter a valid mood.')
    }
  }
  const reset = () => {
    setGenereted(false)
    setMood('')
    setsubject('')
    setFooter('')

  }
  return (
    <div className='max-w-xl mx-auto mt-6 p-4 shadow-sm border rounded-lg bg-white space-y-4 '>
      <h2 className='font-bold '>Mood Mail Generator</h2>

      {!genereted ? (<Moodinput mood={mood} setMood={setMood} disabled={genereted} onGenerate={onGenerate} />) : (<Moodoutput subject={subject} footer={footer} reset={reset} />)}

    </div>
  )
}
export default Home
