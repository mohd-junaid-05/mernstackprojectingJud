import React, { useEffect, useState } from 'react'
import { Navbar } from '../components/Navbar'
import { RateLimitedUI } from '../components/RateLimitedUI';
import api from '../lib/axios';
import axios from 'axios'
import toast, { Toaster } from 'react-hot-toast'
import { NoteCard } from '../components/NoteCard';
import { NoteNotFound } from '../components/NoteNotFound';

export const HomePage = () => {
  const [isRateLimited, setRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setloading] = useState(true);
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes")
        setNotes(res.data)
        setRateLimited(false)

      } catch (error) {
        console.log("Error in fetch", error)
        if (error.response?.status === 429) {
          setRateLimited(true)
        } else {
          toast.error("Failed to load notes")
        }
      } finally {
        setloading(false)
      }
    }
    fetchNotes();
  }, []);

  return (
    <div className='min-h-screen'>
      <Navbar />
      <Toaster />
      {notes.length === 0 && !isRateLimited && <NoteNotFound />}
      {isRateLimited && <RateLimitedUI />}
      <div className='max-w-7xl mx-auto p-4 mt-6'>
        {loading && <div className='text-center text-primary py-10'>Loading notes... </div>}
        {notes.length > 0 && !isRateLimited && (
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 '>
            {
              notes.map((each) => <NoteCard key={each._id} each={each} setNotes={setNotes} /> )
            }

          </div>
        )}
      </div>

    </div>
  )
}
