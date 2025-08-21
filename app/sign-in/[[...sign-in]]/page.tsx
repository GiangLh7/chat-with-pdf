import { SignIn } from '@clerk/nextjs'
import React from 'react'


export default function page() {
  return (
    <div className='flex min-h-screen h-full items-center justify-center m-auto'>
      <SignIn />
    </div>
  )
}