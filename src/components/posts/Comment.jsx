import { Avatar, Button, Textarea } from 'flowbite-react'
import React, { useContext, useState } from 'react'
import DropDownMenu from '../shared/DropDownMenu/DropDownMenu'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import toast from 'react-hot-toast'
import { UserContext } from '../../context/UserContext'
import { useForm } from 'react-hook-form'

export default function Comment({comment ,postUser}) {
  let {userData}=useContext(UserContext);
  let[isEditting,setEditting]=useState(false)
    let {content,createdAt,post:post_id,_id:comment_id,commentCreator:{
    name:userName,
    photo:userImage, _id :user_id} } = comment
      
      let{register,handleSubmit}=useForm()
     let queryClient = useQueryClient()
    //  delete function
    let {mutate:handleDeleteComment}=useMutation({
        mutationFn:deletComment,
        onSuccess:()=>{
            toast.success("comment deleted successfully")
            queryClient.invalidateQueries(["all-posts"])
            queryClient.invalidateQueries(["user-posts"])
        },
        onError:(error)=>{
            console.log(error);
            
        }
    })
    async function deletComment() {
        return await axios.delete(`${import.meta.env.VITE_BASE_URL}comments/${comment_id}`,{
            headers:{
                token:localStorage.getItem("token")
            }
        })
    }
// update function
    let {mutate:handleEditComment}=useMutation({
        mutationFn:editComment,
        onSuccess:()=>{
            toast.success("comment Edited successfully")
            setEditting(false)
            queryClient.invalidateQueries(["all-posts"])
            queryClient.invalidateQueries(["user-posts"])
        },
        onError:(error)=>{
            console.log(error);
            
        }
    })
    async function editComment(value) {
        return await axios.put(`${import.meta.env.VITE_BASE_URL}comments/${comment_id}`,{...value},{
            headers:{
                token:localStorage.getItem("token")
            }
        })
    }
  return (
    <>
    {comment &&
    <div className="flex justify-between items-center">
      <section>
             <div className="flex items-center gap-2">
            <picture>
            <Avatar alt="User" img={!userImage.includes("undefine")?userImage:
                `${import.meta.env.VITE_BASE_URL}uploads/default-profile.png`
            } rounded />
            </picture>
            <div>
                <h2 className='text-lg'>{userName}</h2>
                <span>{new Date(createdAt).toLocaleDateString()}</span>
            </div>
        </div>
       
        
        </section>
 
        {/* dropDown */}
        
        
        <DropDownMenu deletFn={handleDeleteComment} editFn={()=>setEditting(true)} />
        
    </div>
     
    }
    {isEditting?
        <>
        <form onSubmit={handleSubmit(handleEditComment)} className='w-full' >

          <Textarea defaultValue={content} {...register("content")} className='w-full' >

        </Textarea>
        <div className="flex gap-1">
          <Button type='submit' >Update</Button>
          <Button type='reset' color="red" onClick={()=>setEditting(false)}>Cancel</Button>
        </div>
        </form>
       
        </>
        :<p className='ps-12'>{content}</p>}
    </>
  )
}
