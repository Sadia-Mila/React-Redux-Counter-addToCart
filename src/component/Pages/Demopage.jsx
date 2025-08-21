import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment } from '../slice.js/counterSlice'


const Demopage = () => {
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()
  return (
    <>
    <div className="py-12 bg-green-400">
       <h1>{count}</h1>
       <button onClick={() => dispatch(increment())}>Clicked</button>
       
    </div>
    </>
  )
}

export default Demopage