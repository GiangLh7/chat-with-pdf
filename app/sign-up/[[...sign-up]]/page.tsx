import { SignUp } from '@clerk/nextjs'
import React from 'react'


export default function page() {
  return (
    <div className='min-h-screen m-auto flex items-center justify-center'>
      <SignUp />
    </div>
  )
}