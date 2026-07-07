import React from 'react'
import { Route, Routes } from 'react-router'
import { HomePage } from './pages/HomePage'
import  CreatePage  from './pages/CreatePage'
import  NotedetailPage  from './pages/NotedetailPage'
import toast, { Toaster } from 'react-hot-toast'


export const App = () => {
  return (

    <>
      <div data-theme="relative h-full">
        <div className='bg-slate-400'>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/note/:id" element={<NotedetailPage />} />
          </Routes>
        </div>
      </div>
    </>
  )
}
