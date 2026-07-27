import React from 'react'
import Subheader from '../components/Subheader/Subheader'
import Footer from '../components/Footer/Footer';
import Location from "../components/Location/Location";
import ContactComponent from "../components/ContactComponent/ContactComponent";

const Contact = () => {
  return (
    <>
    <Subheader header="Our contact"/>
    <Location />
      <ContactComponent />
    <Footer/>
    </>
  )
}

export default Contact
