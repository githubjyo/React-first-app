import React from 'react'
import { NavLink } from 'react-router-dom'

const PageNotFound = () => {
  return (
    <div>


      <center>

        <br /><br />

        
        <h2 className='text-danger'>404 - Not Found</h2>
        <h3>Looking for something?</h3>
        <p> We're sorry. The Web address you entered is not a functioning page on our site.</p>

        <hr />
        <NavLink to='/'><button className='btn btn-dark btn-sm'>Go to Home Page</button> </NavLink>

      </center>

    </div>
  )
}

export default PageNotFound
