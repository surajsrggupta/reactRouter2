import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet, useNavigation } from 'react-router-dom'

function AppLayout() {

  const navigation = useNavigation()

  if(navigation.state === "loading") return <h2>Loading...</h2>
  return (
    <>
      <Header/>
      <Outlet/>
      <Footer/>
    </>
  )
}

export default AppLayout
