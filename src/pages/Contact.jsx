import React, { useState } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';


const Contact = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("ส่งข้อความสำเร็จ! เราจะติดต่อกลับโดยเร็วที่สุด");
    e.target.reset();
  };

  return (

  <>
  <Nav/>
    <div className="contact-page">
      <div className="contact-container">
        <header className="contact-header">
          <h1>ติดต่อเรา</h1>
          <p>หากคุณมีข้อสงสัยหรือต้องการข้อมูลเพิ่มเติม สามารถติดต่อเราได้ตามช่องทางด้านล่างนี้</p>
        </header>

        <div className="contact-grid">
          <section className="form-section">
            <h3>ส่งข้อความถึงเรา</h3>
            <form onSubmit={handleSubmit}>
              <div className="input-box">
                <label>ชื่อ-นามสกุล</label>
                <input type="text" placeholder="ระบุชื่อของคุณ" required />
              </div>
              <div className="input-box">
                <label>อีเมล</label>
                <input type="email" placeholder="example@mail.com" required />
              </div>
              <div className="input-box">
                <label>ข้อความ</label>
                <textarea rows="4" placeholder="พิมพ์ข้อความที่นี่..." required></textarea>
              </div>
              <button type="submit" className="submit-btn">ส่งข้อความ</button>
              {status && <p className="status-msg">{status}</p>}
            </form>
          </section>

          
          <section className="info-section">
            <div className="info-card tall">
              <span className="icon">📍</span>
              <div>
                <strong>ที่อยู่:</strong>
                <p>123 ถนนเพชรบุรี แขวงถนนพญาไท เขตราชเทวี กรุงเทพมหานคร 10400</p>
              </div>
            </div>

            <div className="info-row">
              <div className="info-card">
                <span className="icon">📞</span>
                <div>
                  <strong>เบอร์โทรศัพท์:</strong>
                  <p>02-xxx-xxxx</p>
                </div>
              </div>
              <div className="info-card">
                <span className="icon">📧</span>
                <div>
                  <strong>อีเมล:</strong>
                  <p>support@carhand2.com</p>
                </div>
              </div>
            </div>

            <div className="info-card">
              <span className="icon">⏰</span>
              <div>
                <strong>เวลาทำการ:</strong>
                <p>จันทร์ - เสาร์: 09:00 - 18:00 น.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
    <Footer />
  </>
  );
};

export default Contact;