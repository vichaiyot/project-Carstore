import React from 'react'
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import { useUserAuth } from '../context/UserAuthContext';

function Nav() {

  const{logOut , user} = useUserAuth()

  console.log(user);

   let navigate = useNavigate()
  
  const handleLogout = async (e)=>{
    e.preventDefault();
    
  
    try{
      await logOut()   
      console.log("OK");
   navigate("/")                 
    } catch(err){
      console.log(err.code);
    console.log(err.message);
   
  
    }
  }

  return (
     <nav>
      <div className="container">
        <div className="nav-con">
          <div className="logo">
            <a href="#">CAR hand <sub>2</sub></a>
          </div>
          <div className="tabbar">
            <ul>
            <li><Link to="/Home">หน้าหลัก</Link></li>
            <li><Link to="/menu">รายการรถ</Link></li>
            <li><Link to="/hot">โปรโมชั้น</Link></li>
            <li><Link to="/contact">ติดต่อ</Link></li>
            <li><Link to="/service">ประกันรถยนต์</Link></li>
          </ul>
         <div className="btn-out">
           <button onClick={handleLogout}>Logout</button>
         </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Nav