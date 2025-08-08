import React from 'react'
import data from './data'
import ItemCard from './ItemCard'
const Home = () => {
  return (
    <>
      <h1 className='text-center bg-info mt-5 mb-5'>Shopping Cart</h1>
      <div className='row justify-content-center'>
        {
          data.productdata.map((item, index) => {
            return (

              <ItemCard img={item.img} itemname={item.itemname} desc={item.desc} price={item.price} id={item.id}></ItemCard>

            )
          })
        }
      </div>
    </>
  )
}

export default Home