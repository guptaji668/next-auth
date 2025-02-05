import React from 'react'
import Header from '../component/header.jsx'
import SignUpPage from './signup/page.jsx'



export default function Home() {
  return (
    <div>
      <Header/>
      <div style={{display:'flex',justifyContent:"center",alignItems:"center", margin:20}} className='fullcontainer'>
      <SignUpPage/>
      </div>
    </div>
  )
}
