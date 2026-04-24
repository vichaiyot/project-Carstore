import React from 'react'
import { useNavigate } from 'react-router-dom';

function CarList() {
   let navigate = useNavigate()

   const nextpage = ()=>{
    navigate("/menu")
   }

   const cars = [
    { img: "/img/car1.jpg", name: "กระบะสุดจ้าบ" },
    { img: "/img/car2.jpg", name: "ไอ้แดงตัวร้าย" },
    { img: "/img/car3.png", name: "น้องจิ่วสุดซิ่ง" },
  ];

  return (
    <section className="content">
      <div className="container">
        <div className="content-title">
          <h3>รถสุดเท่ใน Showroom</h3>
        </div>

        <div className="content-con">
          {cars.map((car, index) => (
            <div className="content-item" key={index}>
              <img src={car.img} alt="" />
              <h4>{car.name}</h4>
              <p>รายละเอียด</p>
              <button className="content-btn" onClick={nextpage}>รายการเพิ่มเติม</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CarList