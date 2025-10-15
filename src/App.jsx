import React from 'react'
import{BrowserRouter as Router , Routes ,Route} from 'react-router-dom'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Resetpassword from './components/Resetpassword'
import Register from './components/Register'
import Reset from './pages/Reset'
import Home from './pages/Home'
import Login from './components/Login'
import Registerlink from './components/Registerlink'
import Resetpasswordlink from './components/Resetpasswordlink'
import image1 from './assets/image/bg.jpg'
import Passwordinput from './components/passwordinput'

function App() {
  return (
    
    <div style={{
      backgroundImage:`url(${image1})`,
      backgroundPosition:'center',
      height:'100vh',
     }}>
     <Router>
      <Routes>
        <Route path='/'element= {<Home/>}/>
        <Route path='Signin'element= {<Signin/>}/>
        <Route path='Signup'element= {<Signup/>}/>
        <Route path='Register'element= {<Register/>}/>
        <Route path='Resetpassword'element= {<Resetpassword/>}/>
        <Route path='Reset'element= {<Reset/>}/>
        <Route path='Login'element= {<Login/>}/>
        <Route path='Registerlink'element= {<Registerlink/>}/>
        <Route path='Resetpasswordlink'element={ <Resetpasswordlink/>}/>
        <Route path='Passwordinput'element= {<Passwordinput/>}/>
      </Routes>
     </Router>
      
    </div>
  )
}

export default App
