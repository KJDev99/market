import React from 'react'
import Movie from './components/Movie'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className='min-h-screen flex flex-col'>
      <Header />
      <div className='grow-1'>
        <Movie />
      </div>
      <Footer />
    </div>
  )
}
