import React from 'react'
import './Store.css'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'
function Store() {
    let navigate = useNavigate()

    const nextpage = ()=>{
        navigate("/contact")
    }
  return (
  <>
  <Nav/>
    <div className='main-store'>
      <h2>บรรยากาศหน้าร้านของเรา</h2>

      <div className="store-container">
        <div className="store-image">
          <img 
            src="public/img/store.webp" 
            alt="store"
          />
        </div>

        <div className="store-detail">
          <h3>Carsome Store เขตห้วยขวาง</h3>
          <p>
            เราจำหน่ายรถยนต์มือสองคุณภาพดี ผ่านการตรวจสอบกว่า 175 จุด
            พร้อมรับประกัน และบริการหลังการขายครบวงจร ให้บริการ 8:00-15:00น
          </p>

          <ul>
            <li>🚗 รถเก๋ง / SUV</li>
            <li>🚙 รถครอบครัว</li>
            <li>⚡ รถไฟฟ้า (EV)</li>
            <li>💰 ผ่อนง่าย อนุมัติไว</li>
            <li>🔧 รับประกันเครื่องยนต์</li>
            <li>📞 09-999-9999</li>
          </ul>

          <button className="store-btn" onClick={nextpage}>ติดต่อเพิ่มเติม</button>
        </div>

      </div>
    </div>
    <Footer/>
    </>
  )
}

export default Store