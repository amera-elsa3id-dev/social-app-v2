import React, { useRef } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Card, Checkbox, Label, TextInput ,Textarea} from "flowbite-react";
import { IoMdCloudUpload } from 'react-icons/io';
import axios from 'axios';
import toast from 'react-hot-toast';
export default function Add() {
    let PostImage = useRef()
    let{register ,handleSubmit ,reset}=useForm({})
 async function  SubmitPost(values){
    // console.log(values.body , values.image[0]);
    // console.log(PostImage.current.files[0]);
    let formData = new FormData()
        formData.append("body",values.body)
        if(values.image[0]){

            formData.append("image",values.image[0])
        }
    try{
        
        let {data :{message}} = await axios.post(`${import.meta.env.VITE_BASE_URL}posts`,formData,
             {
        headers:{
            token:localStorage.getItem("token")
        }
    })
    if(message==="success"){

        reset();
        toast.success(message)
    }
   
    
    }catch(error){
        console.log(error);
        
    }
    }
  return (
    <>
<Card >
      <form onSubmit={handleSubmit(SubmitPost)} className="flex flex-col gap-4">
        
        
        
      <div className="mb-2 block">
        <Label htmlFor="postBody">Post Something</Label>
      </div>
      <div className='flex items-center gap-3'>
      <Textarea id="postBody"  rows={2} {...register("body")} />
      <label htmlFor="image">
      <IoMdCloudUpload className='text-4xl'   />
      </label>
      <input className='hidden' type="file" name="image" id="image" {...register("image")}   />
      </div>

          
        <Button type="submit">Submit</Button>
      </form>
    </Card>
    
    </>
  )
}
