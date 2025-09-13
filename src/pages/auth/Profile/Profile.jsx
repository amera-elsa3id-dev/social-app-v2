import React from 'react'
import Add from '../../../components/posts/Add/Add'
import PostsList from '../../../components/posts/PostsList/PostsList'
import ProfileCard from '../../../components/profile/ProfileCard'

export default function Profile() {
  return (
    <>
    
    <section className='py-12 max-w-2xl mx-auto'>
        <div className="flex flex-col gap-4">
          {/* post form */}
          <Add></Add>
          {/* profile Data */}
          <ProfileCard/>
          {/* posts list */}
          <PostsList isHome={false}/>

        </div>
    </section>
   
    
    </>
  )
}
