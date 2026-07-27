import React from 'react'
import { Link } from 'react-router-dom'
import "./Cta.css"

const Cta = () => {
  return (
    <section className="cta">
       <h1>
        Enroll For Our Various Online Courses
        <br />
        Anywhere From The World
      </h1>
      <Link to="/contact"className='hero-btn'>Contact Us</Link>
    </section>
  )
}

export default Cta
