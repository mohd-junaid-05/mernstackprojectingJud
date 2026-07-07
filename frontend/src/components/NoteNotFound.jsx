import { ArrowBigLeftIcon } from 'lucide-react'
import React from 'react'

export const NoteNotFound = () => {
  return (
    <div className='flex flex-col text-center justify-center align-middle bg-slate-600'>
        <h1 className='text-center text-green-500 text-bold'>their is no Note you have created so far</h1>
        <ArrowBigLeftIcon className='size-4'/>
        <p className='text-gray-400'>create the notes</p>

    </div>
  )
}
