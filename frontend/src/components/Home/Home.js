import React from 'react'
import Carousel from './Carousel'
import Models from './Models'
import PorscheLive from './PorscheLive'
import Comment from './Comment'

const Home = () => {
    localStorage.setItem("Admin" , "false")
    return (
        <>
          <Carousel/>
          <Models/>
          <PorscheLive/>
          <Comment/>

        </>
    )
}
export default Home 