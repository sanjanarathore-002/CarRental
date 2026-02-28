import React from 'react'
import { useNavigate } from 'react-router-dom'
const Page = () => {
    const navigate=useNavigate()
  return (
    <div>
      <button onClick={() => navigate('/home')}>click me</button>
    </div>
  )
}

export default Page
