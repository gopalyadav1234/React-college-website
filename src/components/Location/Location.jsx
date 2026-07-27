import React from 'react'
import "./Location.css"

const Location = () => {
  return (
  
     <section className='location'>
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7023773.637250338!2d66.940402075!3d30.730290800000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39100dbeceaf6095%3A0x1a1509f48e0efb3d!2sGGI%20Boys%20Hostel!5e0!3m2!1sen!2sin!4v1785054283665!5m2!1sen!2sin" 
      width="600"
       height="450"
        style={{border:0}}
         allowfullscreen=""
          loading="lazy"
           referrerpolicy="strict-origin-when-cross-origin">

           </iframe>
    </section>
    
  )
}

export default Location
