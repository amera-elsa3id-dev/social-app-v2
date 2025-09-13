import React, { useContext, useRef, useState } from 'react'
import { Avatar, Button, Card, Textarea } from "flowbite-react";
import Comment from '../comment';
import { FaComment, FaHeart, FaShare } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import AddComment from '../AddComment';
import DropDownMenu from '../../shared/DropDownMenu/DropDownMenu';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';
import { UserContext } from '../../../context/UserContext';
import { useForm } from 'react-hook-form';
import { IoMdCloudUpload } from 'react-icons/io';
export default function PostItem({post ,isPostDetails}) {
    let[isEditting,setEditting]=useState(false)
    let {userData}=useContext(UserContext)
    let{body,comments,createdAt,_id:post_id,image:postImage,user:{name:userName,photo:userImage,_id:user_id}}=post
    let queryClient = useQueryClient()
    let{register ,handleSubmit }=useForm({})
    let {mutate:handleDeletePost}=useMutation({
        mutationFn:deletPost,
        onSuccess:()=>{
            toast.success("post deleted successfully")
            queryClient.invalidateQueries(["all-posts"])
            queryClient.invalidateQueries(["user-posts"])
        },
        onError:(error)=>{
            console.log(error);
            
        }
    })
    async function deletPost() {
        return await axios.delete(`${import.meta.env.VITE_BASE_URL}posts/${post_id}`,{
            headers:{
                token:localStorage.getItem("token")
            }
        })
    }
// update function
    let {mutate:handleEditPost}=useMutation({
        mutationFn:(data)=>editPost(data),
        onSuccess:()=>{
            toast.success("Post Edited successfully")
            setEditting(false)
            queryClient.invalidateQueries(["all-posts"])
            queryClient.invalidateQueries(["user-posts"])
        },
        onError:(error)=>{
            console.log(error);
            
        }
    })
    async function editPost(value) {
        console.log(value);

        let formData = new FormData()
        formData.append("body",value.body)
        if(value.image){
            formData.append("image",value.image[0]) 
        }
        return await axios.put(`${import.meta.env.VITE_BASE_URL}posts/${post_id}`,formData,{
            headers:{
                token:localStorage.getItem("token")
            }
        })
    }
  return (
    <>
    <Card>
        {/* header */}
        <div className='flex justify-between items-center'>
            <header>
             <div className="flex items-center gap-2">
            <picture>
            <Avatar alt="User" img={userImage} rounded />
            </picture>
            <div>
                <h2 className='text-lg'>{userName}</h2>
                <span>{new Date(createdAt).toLocaleDateString()}</span>
            </div>
        </div>
        </header>
        {/* dropdown */}
        {userData?._id==user_id&&
        <DropDownMenu deletFn={handleDeletePost} editFn={()=>setEditting(true)}/>
        }
        
        </div>
        
       
        {/* body */}
        {isEditting?
        <Card >
              <form onSubmit={handleSubmit(handleEditPost)} className="flex flex-col gap-4" encType="multipart/form-data">

              <div className='flex items-center gap-3'>
              <Textarea id="postBody"  rows={2} {...register("body")}  defaultValue={body}/>
              <label htmlFor="image">
              <IoMdCloudUpload className='text-4xl'   />
              </label>
              <input className='hidden' name="image" type="file"  id="image" {...register("image")}  />
              </div>
                <Button type="submit">Submit</Button>
              </form>
            </Card>
            :<>
             <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        {body}
      </h3>
            </>
        }
       
      <img src={postImage} alt="" />
        {/* footer */}
        <div className="flex justify-between border-b-1 p-3">
        <FaHeart />
        <div className='flex items-center gap-1'>
        <FaComment />
        <span >{comments?.length}</span>
        </div>
        <Link to={`/postdetails/${post_id}`}>
        <FaShare />
        </Link>

        </div>
        {/* comment */}
        {
            comments&& comments.length>0 ?
        isPostDetails ?
      comments.map(comment=><Comment comment={comment} postUser={user_id}></Comment>)
      :<Comment postUser={user_id} comment={comments[0]}></Comment>
           :null 
     
    }
    <AddComment post={post_id}></AddComment>
    </Card>
    
    </>
  )
}
