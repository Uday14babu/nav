import './App.css';
import Component1 from './Component1';
import { BrowserRouter as Router, Route, Routes,Link,useNavigate,Outlet } from 'react-router-dom';

const Home=()=>{
  const navigate=useNavigate();
  return(
    <div>
      <h2>Home Page</h2>
      <p>welcome to HomePage</p>
      <button onClick={()=> navigate("/contact")}>Go To Contact Page</button>
    </div>
  );
};
const About=()=>(
  <div>
    <h2>Welcome to About Page</h2>
    <nav>
      <ul>
        <li><Link to ="team">Our Team</Link></li>
        <li><Link to="company">Company</Link></li>
      </ul>
    </nav>
    <Outlet/>
  </div>
);
const Contact=()=>
  <h2>Contact Page</h2>
  const Team=()=>
    <h2>Welcome to Team Page</h2>
  
  const Company=()=>
    <h2>Welcome to Company Page</h2>
  

function App(){
  return(
    <Router>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/Component1">Component</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='team' element={<Team/>}/>
        <Route path='company' element={<Company/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/Component1' element={<Component1/>}/>
      </Routes> 
    </Router>
  );
};
export default App;