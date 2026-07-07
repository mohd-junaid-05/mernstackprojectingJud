import { PenSquareIcon, Trash2Icon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
import { formatDate } from '../lib/utils'
import api from '../lib/axios'
import toast, { Toaster } from 'react-hot-toast'


export const NoteCard = props => {
    const { each, setNotes } = props
    const { title, _id, content, createdAt} = each

    const handleDelete = async (e, id) => {
        e.preventDefault()

        if(!window.confirm("Are you sure to delete this note"))return;

        try {
            await api.delete(`/notes/${id}`)
            toast.success("Note delete successfully")
            setNotes((prev) => prev.filter(note => note._id !== id))
            
        } catch (error) {
            console.log("error in delete :", error)
            toast.error("can't delete the note")
        }

    }

    return (
        <Link to={`/note/${each._id}`} className='card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-green-600'>
            <div className='card-body'>
                <Toaster />
                <h1 className='card-title text-base-content'>{title}</h1>
                <p className='text-base-content/70 line-clamp-3'>{content}</p>
                <div className='card-actions justify-between items-center mt-4'>
                    <span className='text-base-content/60'>{formatDate(createdAt)}</span>
                </div>
                <div className='flex items-center gap-1'>
                    <PenSquareIcon className='size-4' />
                    <button className='btn btn-ghost btn-xs text-error' onClick={(e) => handleDelete(e, each._id)}>
                        <Trash2Icon  className='size-4' />
                    </button>
                </div>

            </div>

        </Link>
    )
}
