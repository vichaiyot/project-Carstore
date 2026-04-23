import React from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";


function Menu({addTOCart}) {
  const navigate = useNavigate()


  const handleOrder = async (car)=>{
  try{
    await addTOCart(car);  
 navigate("/cart");                
  } catch(err){
    alert(err.message);

  }
}
    


 const cars = [
    {
      img: '/img/car1.jpg',
      title: 'กระบะสดจ้าบ',
      year: 2020,
      model: 'Toyota Hilux Revo Z-Edition',
      rating: 4.8,
      details: ['ฟรีดาวน์', 'ไมล์แท้', 'สวยเหมือนใหม่'],
      kilometers: '45-50K กม.',
      gear: 'ออโต้',
      dealer: 'สมชาย รถบ้าน',
      location: 'นครปฐม',
      price: '580,000',
      timeLeft: '5 วัน 13 ชม.',
      promot:'ใหม่!!!',
      stock:10
    },
    {
      img: '/img/car2.jpg',
      title: 'Empty School Room',
      year: 2018,
      model: 'Toyota Commuter',
      rating: 4.5,
      details: ['รถตู้โรงเรียน', 'ดูแลอย่างดี', 'ไมล์ประหยัด'],
      kilometers: '60-65K กม.',
      gear: 'ธรรมดา',
      dealer: 'ศูนย์รถตู้ บจก.',
      location: 'กรุงเทพฯ',
      price: '950,000',
      timeLeft: '4 วัน 1 ชม.',
      promot:'🔥 ราคาพิเศษ',
      stock:9
    },
    {
      img: '/img/car3.png',
      title: 'Students Learning',
      year: 2019,
      model: 'Toyota Hiace VIP',
      rating: 4.7,
      details: ['แต่ง VIP ทั้งคัน', 'เครื่องยนต์ดีเซล', 'แอร์เย็นฉ่ำ'],
      kilometers: '55-60K กม.',
      gear: 'ออโต้',
      dealer: 'บจก. รถตู้ VIP',
      location: 'สมุทรปราการ',
      price: '1,100,000',
      timeLeft: '6 วัน',
      promot:'🔥 ราคาพิเศษ',
      stock:10
    },
    {
        img: '/img/car4.jpg',
        title: 'Interactive Teaching',
        year: 2017,
        model: 'Toyota Commuter VIP',
        rating: 4.6,
        details: ['รถตู้แต่งพร้อมใช้', 'ช่วงล่างนุ่มนวล'],
        kilometers: '70-75K กม.',
        gear: 'ออโต้',
        dealer: 'บจก. รถตู้ไทย',
        location: 'ปทุมธานี',
        price: '880,000',
        timeLeft: '3 วัน',
        promot:'🔥 ราคาพิเศษ',
        stock:11
      },
      // เพิ่มข้อมูลจำลองสำหรับรถอีก 9 คันโดยใช้ title: 'Interactive Teaching' เพื่อให้รายการดูจริง
      { img: '/img/car5.jpg', title: 'Interactive Teaching', year: 2016, model: 'Toyota Commuter GL', rating: 4.4, details: ['เครื่องดีเซลเกียร์ธรรมดา', 'แอร์เย็น'], kilometers: '80-85K กม.', gear: 'ธรรมดา', dealer: 'ลุงชัย รถตู้', location: 'นนทบุรี', price: '790,000', timeLeft: '1 วัน',promot:'🔥 ราคาพิเศษ', stock:7},
      { img: '/img/car6.jpg', title: 'Interactive Teaching', year: 2021, model: 'Toyota Commuter', rating: 5.0, details: ['สวยเหมือนใหม่', 'ไมล์น้อย'], kilometers: '5-10K กม.', gear: 'ออโต้', dealer: 'โชว์รูมรถตู้', location: 'กรุงเทพฯ', price: '1,350,000', timeLeft: '7 วัน' ,promot:'🔥 ราคาพิเศษ',stock:15},
      { img: '/img/car7.jpg',title: 'Interactive Teaching', year: 2018, model: 'Nissan Urvan NV350', rating: 4.2, details: ['ราคาประหยัด', 'แอร์เย็น'], kilometers: '90-95K กม.', gear: 'ธรรมดา', dealer: 'นิสสันรถตู้', location: 'นครปฐม', price: '650,000', timeLeft: '2 วัน' ,promot:'🔥 ราคาพิเศษ',stock:4 },
      { img: '/img/car8.jpg', title: 'Interactive Teaching', year: 2020, model: 'Hyundai H-1 Deluxe', rating: 4.9, details: ['VIP ทั้งคัน', 'ไมล์แท้'], kilometers: '40-45K กม.', gear: 'ออโต้', dealer: 'ฮุนไดรถตู้', location: 'สมุทรปราการ', price: '1,450,000', timeLeft: '5 วัน' ,promot:'ใหม่!!!',stock:9},
      { img: '/img/car9.jpg', title: 'Interactive Teaching', year: 2017, model: 'Toyota Commuter VIP', rating: 4.3, details: ['ภายในแต่งสวย', 'ช่วงล่างนุ่ม'], kilometers: '85-90K กม.', gear: 'ออโต้', dealer: 'บจก. รถตู้ซิ่ง', location: 'ปทุมธานี', price: '830,000', timeLeft: '3 วัน' ,promot:'🔥 ราคาพิเศษ',stock:6},
      { img: '/img/car10.jpg', title: 'Interactive Teaching', year: 2015, model: 'Toyota Commuter VIP', rating: 4.1, details: ['แอร์เย็นทั่วคัน', 'เครื่องยนต์เยี่ยม'], kilometers: '110-115K กม.', gear: 'ธรรมดา', dealer: 'อาเจ็ก รถตู้', location: 'กรุงเทพฯ', price: '690,000', timeLeft: '1 วัน' ,promot:'🔥 ราคาพิเศษ',stock:6},
      { img: '/img/car11.jpg', title: 'Interactive Teaching', year: 2019, model: 'Toyota Hiace GL', rating: 4.7, details: ['เครื่องยนต์ดีเซล', 'แอร์เย็น'], kilometers: '50-55K กม.', gear: 'ออโต้', dealer: 'บจก. รถตู้เมืองกรุง', location: 'กรุงเทพฯ', price: '1,050,000', timeLeft: '4 วัน' ,promot:'ใหม่!!!',stock:9},
      { img: '/img/car12.jpg', title: 'Interactive Teaching', year: 2016, model: 'Toyota Commuter VIP', rating: 4.5, details: ['ภายในสวยแต่งครบ', 'ช่วงล่างนุ่ม'], kilometers: '85-90K กม.', gear: 'ออโต้', dealer: 'พี่ชัย รถตู้', location: 'นนทบุรี', price: '770,000', timeLeft: '2 วัน',promot:'ใหม่!!!' ,stock:10},
      { img: '/img/car13.jpg', title: 'Interactive Teaching', year: 2018, model: 'Toyota Commuter VIP', rating: 4.6, details: ['พร้อมใช้งาน', 'เครื่องยนต์ดีช่วงล่างเยี่ยม'], kilometers: '65-70K กม.', gear: 'ธรรมดา', dealer: 'บจก. รถตู้ประหยัด', location: 'นครปฐม', price: '890,000', timeLeft: '6 วัน' ,promot:'ใหม่!!!',stock:18},
  ];
 
  return (
    <>
    <Nav/>
    <main id="Menu">
      <h1 style={{ textAlign: 'center',margin: '20px' }}>รายการรถมือสอง
      </h1>
      <div className="gallery">
        {cars.map((car, index) => (
         <div className="car-card" style={styles.carCard} kay ={index}>
      {/* ส่วนรูปภาพ */}
      <div className="image-section">
        <div className="main-img-container" style={{ position: 'relative' }}>
          <img 
            src={car.img} 
            alt={car.model} 
            className="main-img" 
            style={styles.mainImg}
            onError={(e) => { e.target.src = 'https://via.placeholder.com/300x160?text=No+Image'; }}
          />
          <span className="badge-used" style={styles.badge}> {car.promot}</span>
          <div className="img-count" style={styles.imgCount}>📷 15</div>
        </div>
        <div className="thumb-grid" style={styles.thumbGrid}>
          <div className="thumb" style={styles.thumb}></div>
          <div className="thumb" style={styles.thumb}></div>
          <div className="thumb" style={styles.thumb}></div>
        </div>
    
      </div>

      {/* ส่วนเนื้อหาหลัก */}
      <div className="content-section" style={styles.contentSection}>
        <div className="title-area">
          <h2 className="car-title" style={{ fontSize: '1.2rem', margin: '10px 0' }}>
            {car.year} {car.model}
          </h2>
          <p className="car-details" style={{ color: '#666' }}>{car.details.join(', ')}</p>
        </div>
        
        <div className="price-area">
         
          <div className="price-tag">
            <span className="price-num" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#007bff' }}>{car.price}</span>
            <span className="currency"> บาท</span>
          </div>
        </div>
      </div>

      {/* ส่วนข้อมูลทางเทคนิคและปุ่มติดต่อ */}
      <div className="info-section" style={styles.infoSection}>
       
        
        <ul className="specs-list" style={{ listStyle: 'none', padding: 0 }}>
          <li><span>🚗</span> <strong>{car.model.substring(0, 15)}...</strong> <span className="rating">⭐ {car.rating}</span></li>
          <li><span>⏱️</span> {car.kilometers}</li>
          <li><span>⚙️</span> เกียร์{car.gear}</li>
          <li><span>📍</span> {car.location}</li>
          <li><span>👤</span> {car.dealer} <span className="verified" style={{ color: 'green' }}>✔</span></li>
        </ul>

        <div className="contact-btns" style={styles.contactBtns}>
                  
                  <button  style={styles.btnCall} onClick={()=>handleOrder(car)} >
                    สั่งซื้อ
                  </button>
          
        </div>
      </div>
    </div>
        ))}
      </div>
    </main>
    <Footer/>
     </>
  );
}
const styles = {
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center'
  },
  carCard: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '15px',
    backgroundColor: '#fff',
    width: '350px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  mainImg: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    borderRadius: '4px'
  },
  badge: {
    position: 'absolute',
    top: '10px',
    left: '10px',
    background: '#c20000',
    borderRadius:'5px',
    color: '#fff',
    padding: '2px 8px',
    fontSize: '0.8rem'
  },
  imgCount: {
    position: 'absolute',
    bottom: '10px',
    right: '10px',
    background: 'rgba(0,0,0,0.6)',
    color: '#fff',
    padding: '2px 5px',
    borderRadius: '4px'
  },
  thumbGrid: { display: 'flex', gap: '5px', marginTop: '5px' },
  thumb: { width: '32%', height: '50px', backgroundColor: '#eee' },
  actionLinks: { marginTop: '10px', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' },
  contentSection: { borderBottom: '1px solid #eee', paddingBottom: '10px' },
  infoSection: { paddingTop: '10px' },
  contactBtns: { display: 'flex', flexDirection: 'column', gap: '5px', marginTop: '10px' },
  btnCall: { backgroundColor: '#28a745', color: '#fff', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer' },
  btnLine: { backgroundColor: '#00c300', color: '#fff', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer' },
};

export default Menu;

