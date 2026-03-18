import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/landing.css'
export const Landing = () => {
  return (
    <div className='landing-continer'>
    <div className='landing-botton'>
         <h2>Welcome to PopX</h2>
    <p>
      Lorem ipsum dolor sit amet,<br />
      consectetur adipisicing elit.
    </p>
    <Link to='/signup'><button className='primary-btn'>create account</button></Link>
    <Link to='/login'><button className='secondary-btn'>alredy registered ? login</button></Link>

        </div>

    </div>
  )
}
