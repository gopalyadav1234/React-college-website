import React from 'react'
import Navbar from '../Navbar/Navbar'
import "./Subheader.css"

const Subheader = ({header}) => {
  return (
    <section className='sub-header'>
      <Navbar/>
      <h1>{header}</h1>
    </section>
  )
}

export default Subheader
