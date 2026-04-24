import React from 'react'
import { useNavigate } from 'react-router-dom'

function Conteact() {
  let navigate = useNavigate()

   const nextpage = ()=>{
    navigate("/store")
   }
  return (
    <section className="contact-contener">
      <div className="contact">
        <div className="contact-header">
          <h2>ขายรถกับ CARSOME ต้องไปที่ไหน?</h2>
          <p>เลือกจุดใกล้บ้านคุณได้เลย</p>
        </div>

        <div className="contact-info">
          {[...Array(4)].map((_, i) => (
            <div className="info-item" key={i}>
              <p className="header">จุดตรวจรถ/ประเมินราคา</p>
              <p className="titel">ห้วยขวาง</p>
              <p className="time">8:00 - 15:00</p>
              <h4>09-999-9999</h4>
              <button className="btn-info" onClick={nextpage} >ดูหน้าร้าน</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Conteact