import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import PostItem from '../../components/posts/PostItem/PostItem'

export default function PostDetails() {
    let [postData ,setPostData]=useState(null)
     let {id:post_id}= useParams()
   useEffect(()=>{
    getPostDetails()
   },[])
   async function getPostDetails() {
    try{
         let{data}=await axios.get(`${import.meta.env.VITE_BASE_URL}posts/${post_id}`,{
        headers:{
            token:localStorage.getItem("token")
        }
    })

    setPostData(data.post)
    }catch(error){
        console.log(error);
        
    }
   
   }
  return (
    postData&&
    <section className='py-12 max-w-2xl mx-auto'>
        <div className="flex flex-col gap-4">
            <PostItem post={postData} key={postData._id} isPostDetails={true} />
            </div></section>
  )
}
