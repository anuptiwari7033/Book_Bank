import React from 'react'

const Card = ({item}) => {
  return (
    <div className='mt-4 my-3 p-3'>
      <div className="card bg-base-90 w-80 shadow-sm hover:scale-105 duration-100">
  <figure>
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      story Title
      <div className="badge badge-secondary">{item.name}</div>
    </h2>
    <p>{item.title}</p>
    <div className="card-actions flex justify-between items-center">
      <div className="badge badge-outline">${item.price}</div>
      <div className="badge badge-outline hover:bg-pink-300 duration-900 hover:text-white  ">BUY NEW</div>
    </div>
  </div>
</div>
    </div>
  )
}

export default Card
