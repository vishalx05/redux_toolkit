import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment,decrement, changeByValue } from '../store/features/counter/counterSlice';

const Counter = () => {
    const dispatch=useDispatch()
    const storeValue=useSelector(state=>state.counter.value);

    const handleIncrement=()=>{
        dispatch(increment())
    }
    const handledecrement=()=>{
        dispatch(decrement())
    }
    const [value,setValue]=useState(0)
    const handleChange=(e)=>{
        dispatch(changeByValue(value))
    }
    
  return (
    <div>

<h2>{storeValue}</h2>
<button onClick={handleIncrement}>inc</button>
<button onClick={handledecrement}>dec</button>
<input type="number" onChange={(e)=>setValue(e.target.value)} />
<button onClick={handleChange}>Handle Change bY Value</button>

    </div>
  )
}

export default Counter