import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext)

  // 🛡️ Safety check
  if (!Array.isArray(food_list)) {
    return <div>Loading dishes...</div>
  }

  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {food_list
          .filter(item => category === "All" || item.category === category)
          .slice(0, 50)
          .map((item, index) => {
            if (category==="All" || category===item.category){
              return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image}/>
            }
          })}
      </div>
    </div>
  )
}

export default FoodDisplay
