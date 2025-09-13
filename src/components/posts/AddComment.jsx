import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { Button, Card, Label, Textarea } from 'flowbite-react'
import React from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

export default function AddComment({post}) {
   let queryClient= useQueryClient();
 
    let{register ,handleSubmit ,reset ,formState:{isSubmitting ,isValid}}=useForm({})
    let {mutate ,isPending } =useMutation({
        mutationFn:SubmitComment,
        onSuccess:(data)=>{
            toast.success(data.data.message)
            reset()
            queryClient.invalidateQueries(['all-posts']);
            queryClient.invalidateQueries(['user-posts']); 
        },
        onError:(error)=>{
            console.log(error); 
        },

    })
    async function  SubmitComment(values){
 
          return await axios.post(`${import.meta.env.VITE_BASE_URL}comments`,{...values,post},
                {
           headers:{
               token:localStorage.getItem("token")
           }
       })
       }
     return (
       <>
   <div>
         <form onSubmit={handleSubmit(mutate)} className="flex flex-col gap-4">         
         <Textarea id="postBody"  rows={2} {...register("content",{required:"commnet mustn't be empty"})} placeholder='add a comment ...' />                    
           <Button disabled={ isPending||isSubmitting ||!isValid} type="submit">Submit</Button>
         </form>
       </div>
       
       </>
     )
}
