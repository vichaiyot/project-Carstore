import React from 'react'
import Nav from '../components/Nav'
import CarList from '../components/CarList'
import Conteact from '../components/Conteact'
import MainContent from '../components/MainContent'
import Service from '../components/Service'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
    <Nav/>
    <MainContent/>
    <CarList/>
    <Service/>
    <Conteact/>
    <Footer/>
    </>
  )
}

export default Home