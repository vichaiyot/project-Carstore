import React, { useState } from 'react';
import "./Hero.css";
import Nav from '../components/Nav';

function Hero() {
  // 1. เก็บ State เฉพาะสถานะการดาวน์โหลด
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // 2. ฟังก์ชันจัดการเมื่อกดปุ่ม Download
  const handleDownload = () => {
    // เปลี่ยนสถานะเป็นกำลังดาวน์โหลด
    setIsDownloading(true);
    
    // จำลองเวลาโหลด (เช่น รอสร้างไฟล์ หรือดึงข้อมูล)
    setTimeout(() => {
      // 3. สร้างลิงก์และสั่งดาวน์โหลดไฟล์จริง (ปรับ href ให้ตรงกับตำแหน่งไฟล์ของคุณ)
      const link = document.createElement('a');
      link.href = '/img/car5.jpg'; 
      link.download = 'รถมือสองคุณภาพดี-Catalog.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // 4. อัปเดตสถานะว่าดาวน์โหลดสำเร็จ
      setIsDownloading(false);
      setDownloadSuccess(true);

      // รีเซ็ตปุ่มกลับเป็นสถานะปกติหลังจาก 3 วินาที
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 3000);

    }, 1500); // หน่วงเวลาไว้ 1.5 วินาทีเพื่อให้เห็น Animation โหลด
  };

  return (
    <>
      <Nav />
      <div className="heros">
        <div className="overlay"></div>

        <div className="heros-content">
          <h1>รถมือสองคุณภาพดี</h1>
          <p>ราคาคุ้ม พร้อมใช้งาน ส่งฟรีทั่วไทย</p>

          <div className="cta-buttons">
            <button 
              onClick={handleDownload}
              className={`btn primary ${isDownloading ? 'loading' : ''} ${downloadSuccess ? 'success' : ''}`}
              disabled={isDownloading || downloadSuccess}
            >
              {/* เปลี่ยนข้อความตามสถานะการกด */}
              {isDownloading 
                ? '⏳ กำลังดาวน์โหลด...' 
                : downloadSuccess 
                  ? '✅ ดาวน์โหลดสำเร็จ!' 
                  : 'Download'}
            </button>
          </div>

          <div className="features">
            <span>✅ รับประกัน 1 ปี</span>
            <span>✅ ฟรีดาวน์</span>
            <span>✅ ตรวจเช็ค 100 จุด</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;