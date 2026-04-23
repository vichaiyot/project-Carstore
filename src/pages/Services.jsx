import React, { useState } from 'react';
import "./Services.css";
import Nav from '../components/Nav';
import Footer from '../components/Footer';

function Services() {
  // 1. สร้าง State แบบ Object เพื่อเก็บข้อมูลฟอร์มทั้งหมด
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    insuranceClass: null, // เก็บค่า 1, 2 หรือ 3
    brand: '',
    year: ''
  });

  // State สำหรับจัดการ UI (กำลังโหลด, แสดงผลลัพธ์)
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // 2. ฟังก์ชันจัดการเมื่อพิมพ์ข้อมูลในช่องต่างๆ
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // 3. ฟังก์ชันจัดการเมื่อคลิกเลือกชั้นประกัน
  const handleClassClick = (value) => {
    // ป้องกันการโหลดหน้าเว็บหากปุ่มอยู่ใน form
    setFormData({
      ...formData,
      insuranceClass: value
    });
  };

  // 4. ฟังก์ชันจัดการเมื่อกดปุ่มเช็คราคา
  const handleSubmit = (e) => {
    e.preventDefault(); // ป้องกันการรีเฟรชหน้า

    // เช็คว่ากรอกข้อมูลครบไหม (Validation แบบง่าย)
    if (!formData.name || !formData.age || !formData.insuranceClass || !formData.brand || !formData.year) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วนเพื่อเช็คราคาครับ");
      return;
    }

    // จำลองสถานะกำลังส่งข้อมูล/คำนวณ
    setIsSubmitting(true);
    setShowResult(false);

    setTimeout(() => {
      setIsSubmitting(false);
      setShowResult(true);
      
      // ในการใช้งานจริง ตรงนี้คุณจะใช้ axios หรือ fetch เพื่อส่ง formData ไปยัง Backend API
      console.log("ข้อมูลที่ส่งไป Backend:", formData);
    }, 1500);
  };

  // ฟังก์ชันสร้างตัวเลือกปีแบบอัตโนมัติ (เช่น จากปีปัจจุบัน ย้อนหลังไป 15 ปี)
  const currentYear = new Date().getFullYear();
  const years = Array.from(new Array(15), (val, index) => currentYear - index);

  return (
    <>
      <Nav />
      <div className="contact-page">
        
        <div className="hero">
          <div className="hero-overlay">
            <h1>ประกันรถยนต์</h1>
            <p>ปกป้องตัวคุณและครอบครัวจากความเสี่ยงบนท้องถนน</p>
          </div>
        </div>
        
        <div className="form-container">
          <h2>รับใบเสนอราคาประกันรถยนต์</h2>

          {/* เปลี่ยนเป็น <form> เพื่อให้จัดการ Submit ได้ดีขึ้น */}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>ชื่อ - นามสกุล</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="กรอกชื่อของคุณ" 
              />
            </div>

            <div className="form-group">
              <label>อายุ</label>
              <input 
                type="number" 
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="เช่น 25" 
              />
            </div>

            <div className="form-group">
              <label>ประกันภัยชั้น</label>
              <div className="options">
                {/* เพิ่ม type="button" เพื่อไม่ให้ปุ่มเหล่านี้เผลอไป Submit ฟอร์ม */}
                <button type="button" onClick={() => handleClassClick(1)} className={formData.insuranceClass === 1 ? "active" : ""}>1</button>
                <button type="button" onClick={() => handleClassClick(2)} className={formData.insuranceClass === 2 ? "active" : ""}>2</button>
                <button type="button" onClick={() => handleClassClick(3)} className={formData.insuranceClass === 3 ? "active" : ""}>3</button> 
              </div>
            </div>

            <div className="form-group">
              <label>ยี่ห้อรถ</label>
              <input 
                type="text" 
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="เช่น Toyota" 
              />
            </div>

            <div className="form-group">
              <label>ปีที่ผลิต</label>
              <select name="year" value={formData.year} onChange={handleChange}>
                <option value="">เลือกปี</option>
                {/* วนลูปแสดงปีแบบอัตโนมัติ */}
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? "⏳ กำลังคำนวณราคา..." : "เช็คราคา"}
            </button>
          </form>

          {/* 5. แสดงผลลัพธ์จำลองเมื่อคำนวณเสร็จ */}
          {showResult && (
            <div className="result-box" style={{ marginTop: '20px', padding: '15px', backgroundColor: '#eefcf5', border: '1px solid #4caf50', borderRadius: '8px' }}>
              <h3 style={{ color: '#2e7d32', margin: '0 0 10px 0' }}>✅ เช็คราคาสำเร็จ!</h3>
              <p>คุณ <strong>{formData.name}</strong> (อายุ {formData.age} ปี)</p>
              <p>รถยนต์: <strong>{formData.brand}</strong> ปี <strong>{formData.year}</strong></p>
              <p>เบี้ยประกันชั้น <strong>{formData.insuranceClass}</strong> เริ่มต้นที่: <strong>12,500 บาท/ปี</strong></p>
              <small style={{ color: '#666' }}>*พนักงานของเราจะติดต่อกลับไปพร้อมใบเสนอราคาฉบับเต็มครับ</small>
            </div>
          )}

        </div>
      </div>
      <Footer />
    </>
  );
}

export default Services;