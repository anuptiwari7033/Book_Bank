import React from 'react'
import List from '../../public/List.json'
import Card from './Card.jsx';
import {Link} from "react-router-dom"
const Course = () => {
  return (
   <>
  <div className=' max-w-screen-2xl container mx-auto md:px-20 px-4 '>
    <div className='mt-28 item-center justify-center text-center'>
        <h1 className='text-2xl font-bold md:text-4xl'>Hello, welcomes here to learn something <span className='text-pink-500'>new everyday!!!</span></h1>
        <p className='mt-12'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, et totam. Tempora amet atque expedita, quae corrupti totam sed pariatur
             corporis at veniam est voluptas animi!Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, et totam.
              Tempora amet atque expedita, quae corrupti totam sed pariatur corporis at veniam est voluptas animi!</p>
              <Link to="/">
       <button className='bg-pink-600  mt-4 px-2 py-1 text-white rounded hover:bg-pink-400 duration-100'>Back</button>
       </Link>
    </div >
    <div  className='grid grid-cols-1 md:grid-cols-4'>
    {
    List.map((item)=>(
        <Card item={item} key={item.id}/>
    ))
    }
    </div>
  </div>
   </>
  )
}

export default Course
