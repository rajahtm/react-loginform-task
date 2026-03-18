import React from 'react'
import img from '../images/img.jpg'
import '../styles/profile.css'

export const Profile = () => {
  return (
    <div className='profile-container'>
        <img src={img} alt="profile" />
        <span>vaddempudi raja</span>
        <p>vaddempudi@gmail.com</p>
        <h3>Lorem, ipsum dolor sit amet consectetur adipisicing elit. <br /> Dicta vero molestias  provident, esse qui suscipit doloremque!</h3>

    </div>
  )
}
