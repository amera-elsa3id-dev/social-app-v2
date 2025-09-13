import React, { useContext, useState } from 'react'
import { Avatar, Card } from "flowbite-react";
import { UserContext } from '../../context/UserContext';
import { Button, Modal, ModalBody, ModalHeader } from "flowbite-react";
import { FileInput, Label } from "flowbite-react";
import { Link } from 'react-router-dom';
import { MdEdit } from "react-icons/md";
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export default function ProfileCard() {
    let{userData ,getUserData}=useContext(UserContext)
    const [openModal, setOpenModal] = useState(false);
     let{register ,handleSubmit }=useForm({})
     let queryClient=useQueryClient()
     async function uploadUserImage(data) {
        console.log(data);
        let formData= new FormData()
        formData.append("photo",data.photo[0])
        return await axios.put(`${import.meta.env.VITE_BASE_URL}users/upload-photo`,formData,{
            headers:{
                token:localStorage.getItem("token")
            }
        })
     }
     let{mutate:uploadImage }=useMutation({
        mutationFn:uploadUserImage,
        onSuccess:()=>{
            setOpenModal(false)
            toast.success("image uploaded ")
            queryClient.invalidateQueries(["user-posts"])
            getUserData(localStorage.getItem("token"))
        }
     })
  return (<>
  {userData && 
        <Card>
      <div className="flex flex-col items-center pb-10">
        <div className='relative'>
  <Avatar className='avatar shadow-lg size-24 mb-2' alt={userData.name} img={userData.photo} rounded />
        
         <MdEdit className=" bottom-0 right-0 absolute cursor-pointer dark:bg-gray-900 dark:text-white p-2 size-8 rounded-full" onClick={() => setOpenModal(true)} />
        </div>
      

        <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">{userData.name}</h5>
        <span className="text-sm text-gray-500 dark:text-gray-400">{userData.email}</span>
        <span className="text-sm text-gray-500 dark:text-gray-400">{userData.dateOfBirth}</span>
        <span className="text-sm text-gray-500 dark:text-gray-400">{userData.gender}</span>
        <div className="mt-4 flex space-x-3 lg:mt-6">
          
          <Link
            to="/change-password"
            className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-center text-sm font-medium text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-700"
          >
            Change Password
          </Link>
        </div>
      </div>
    </Card>
    }
      <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
        <ModalHeader />
        <ModalBody>
            <form onSubmit={handleSubmit(uploadImage)} >
                <div className="flex w-full items-center justify-center">
      <Label
        htmlFor="dropzone-file"
        className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:hover:border-gray-500 dark:hover:bg-gray-600"
      >
        <div className="flex flex-col items-center justify-center pb-6 pt-5">
          <svg
            className="mb-4 h-8 w-8 text-gray-500 dark:text-gray-400"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 16"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
            />
          </svg>
          <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="font-semibold">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
        </div>
        <FileInput id="dropzone-file" className="hidden" {...register("photo")}/>
      </Label>
    </div>
    <Button className='mt-2' type='submit'>Upload Image</Button>
            </form>
          
        </ModalBody>
      </Modal>
  </>
    
     
  )
}
