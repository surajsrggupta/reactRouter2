import React from 'react'
import { NavLink, useNavigate, useRouteError } from 'react-router-dom'


function ErrorPage() {
    const error = useRouteError()
    const navigate = useNavigate()

    const handleGoBack= ()=>{
        // navigate("/") //redirects to homepage
        navigate(-1)
    }

  return (
    <div>
      <h2>Error</h2>
      <p>{error.status}</p>
      <NavLink to="/">Go to homepage</NavLink>
      <button onClick={handleGoBack}>Go Back</button>
    </div>
  )
}

export default ErrorPage
