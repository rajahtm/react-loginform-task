import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Landing } from './pages/Landing'
import { Signup } from './pages/Signup'
import { Login } from './pages/Login'
import { Profile } from './pages/Profile'
import { Route,Routes } from 'react-router-dom'
import { ProtectedRoute } from './ProtectedRoute'


function App() {


  return (
<>
<Routes>
  <Route path='/' element={
    <Landing/>
 }/>
   <Route path='/login' element={
    <Login/>
   }/>
   <Route path='/signup' element={
    <Signup/>
   }/>
   <Route path='/profile' element={<ProtectedRoute>
    <Profile/>
   </ProtectedRoute>}/>
</Routes>

</>

  )
}

export default App
