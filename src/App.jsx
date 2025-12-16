// Import routing components from react-router
import { Routes, Route } from 'react-router';
import { HomePage } from './Pages/HomePage'

import './App.css'

function App() {


  return (
    <div>
      {/* Routes container: defines all app routes */}
      <Routes>
            {/* Route for the home page */}
            {/* When the path is '/', HomePage component is rendered */}
        <Route index element={<HomePage />} /> 
        <Route path='chekout' element={<div>test checkout</div>} />
      </Routes>
      
     </div>
  )
}

export default App
