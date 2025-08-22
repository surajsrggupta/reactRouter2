import React from 'react'
import { Form } from 'react-router-dom'



const contactForm = async({request})=>{
  try {
    const res = await request.formData()
  const data = Object.fromEntries(res)
  console.log(data)
  return null
  } catch (error) {
    console.log(error.message)
  }

    }


function Contact() {



  return (
    <div>
      <h2>Contact Us</h2>
      <section>
        {/* //this Form is components not html form */}
        <Form method='POST' action="/Contact">

          <label htmlFor="name">Name</label>
          <input type="name" name="name" id="name" />

          <label htmlFor="email">Email</label>
          <input type="email" name="email" id="email" />

          <label htmlFor="message">Message</label>
          <textarea name="message" id="message"></textarea>
          <button>Submit</button>


        </Form>
      </section>
    </div>
  )
}

export  {Contact, contactForm}
