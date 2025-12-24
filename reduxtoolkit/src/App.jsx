import React from 'react'
import Counter from './components/Counter'
import { useDispatch } from 'react-redux'
import { changeName } from './store/features/counter/counterSlice'
import Users from './components/Users'
const App = () => {
  const dispatch=useDispatch()

  return (
    <div>
      <h1>hello redux</h1>

        <Counter />
        <Users />
        <input type="text" onChange={(e)=>dispatch(changeName(e.target.value))} />

    </div>
  )
}

export default App