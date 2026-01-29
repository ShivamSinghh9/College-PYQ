import React from 'react'

const Contact = () => {
  return (
    <div className='contactmain'>
      <div className='infoheading'>
        <h1>ARYABHATTA KNOWLEDGE UNIVERSITY</h1>
      </div>
      <div className='contactheading'>
        <h1>CONTACT US</h1>
      </div>
      <div className="fullcontact">
          <div className="contact">
            <h2 className='text-xl font-bold underline'>CONTACT</h2>
            <p>Contact Number : 0612 235 1919</p>
            <p>Email Address : info@akubihar.ac.in</p>
          </div>
          <div className="address">
            <h2 className='text-xl font-bold underline'>ADDRESS</h2>
            <p>Gyan Parisar, Mithapur</p>
            <p>Patna - 800001, Bihar, India</p>
          </div>
        <div className="image">
          <img src="https://i.pinimg.com/736x/e4/2b/fc/e42bfc6745af9a8c9d5ecaea2125de52.jpg" alt="" />
        </div>
      </div>
      
    </div>
  )
}

export default Contact