import React from 'react'
import PostsList from '../../components/posts/PostsList/PostsList'
import Add from '../../components/posts/Add/Add'



export default function Posts() {
  
  return (
    <>
    
    <section className='py-12 max-w-2xl mx-auto'>
        <div className="flex flex-col gap-4">
          {/* post form */}
          <Add></Add>
          {/* posts list */}
          <PostsList/>

        </div>
    </section>
    </>
  )
}
