import React from 'react'
import Navbar from './components/Navbar'
import CustomerAdd from './CustomerAdd'
import {Provider} from 'react-redux'
import { store } from './store'

const App = () => {
  return (
    <Provider store={store}>
    <div>
      <Navbar/>
      <h3 className='text-2xl font-bold text-gray-800 mt-6 mb-4'>
        react reduct  example</h3>
      <CustomerAdd/>
      
    </div>
    </Provider>
  )
}

export default App