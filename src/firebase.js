import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// แก้ไข: ต้องนำเข้า getFirestore และ collection/addDoc เพื่อใช้งาน Database
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA7ckH7fvEXfDet0CexpnQhLTEUPVY8GcI",
  authDomain: "car-store-688c4.firebaseapp.com",
  projectId: "car-store-688c4",
  storageBucket: "car-store-688c4.firebasestorage.app",
  messagingSenderId: "91988333990",
  appId: "1:91988333990:web:f95069445e9d62ab946b67",
  measurementId: "G-8PL73NENC2"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app); // เปลี่ยนจาก getAnalytics เป็น getFirestore
const auth = getAuth(app);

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
      price: '580000',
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
      price: '950000',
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
      price: '1100000',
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
        price: '880000',
        timeLeft: '3 วัน',
        promot:'🔥 ราคาพิเศษ',
        stock:11
      },
      // เพิ่มข้อมูลจำลองสำหรับรถอีก 9 คันโดยใช้ title: 'Interactive Teaching' เพื่อให้รายการดูจริง
      { img: '/img/car5.jpg', title: 'Interactive Teaching', year: 2016, model: 'Toyota Commuter GL', rating: 4.4, details: ['เครื่องดีเซลเกียร์ธรรมดา', 'แอร์เย็น'], kilometers: '80-85K กม.', gear: 'ธรรมดา', dealer: 'ลุงชัย รถตู้', location: 'นนทบุรี', price: '790000', timeLeft: '1 วัน',promot:'🔥 ราคาพิเศษ', stock:7},
      { img: '/img/car6.jpg', title: 'Interactive Teaching', year: 2021, model: 'Toyota Commuter', rating: 5.0, details: ['สวยเหมือนใหม่', 'ไมล์น้อย'], kilometers: '5-10K กม.', gear: 'ออโต้', dealer: 'โชว์รูมรถตู้', location: 'กรุงเทพฯ', price: '1350000', timeLeft: '7 วัน' ,promot:'🔥 ราคาพิเศษ',stock:15},
      { img: '/img/car7.jpg',title: 'Interactive Teaching', year: 2018, model: 'Nissan Urvan NV350', rating: 4.2, details: ['ราคาประหยัด', 'แอร์เย็น'], kilometers: '90-95K กม.', gear: 'ธรรมดา', dealer: 'นิสสันรถตู้', location: 'นครปฐม', price: '650000', timeLeft: '2 วัน' ,promot:'🔥 ราคาพิเศษ',stock:4 },
      { img: '/img/car8.jpg', title: 'Interactive Teaching', year: 2020, model: 'Hyundai H-1 Deluxe', rating: 4.9, details: ['VIP ทั้งคัน', 'ไมล์แท้'], kilometers: '40-45K กม.', gear: 'ออโต้', dealer: 'ฮุนไดรถตู้', location: 'สมุทรปราการ', price: '1450000', timeLeft: '5 วัน' ,promot:'ใหม่!!!',stock:9},
      { img: '/img/car9.jpg', title: 'Interactive Teaching', year: 2017, model: 'Toyota Commuter VIP', rating: 4.3, details: ['ภายในแต่งสวย', 'ช่วงล่างนุ่ม'], kilometers: '85-90K กม.', gear: 'ออโต้', dealer: 'บจก. รถตู้ซิ่ง', location: 'ปทุมธานี', price: '830000', timeLeft: '3 วัน' ,promot:'🔥 ราคาพิเศษ',stock:6},
      { img: '/img/car10.jpg', title: 'Interactive Teaching', year: 2015, model: 'Toyota Commuter VIP', rating: 4.1, details: ['แอร์เย็นทั่วคัน', 'เครื่องยนต์เยี่ยม'], kilometers: '110-115K กม.', gear: 'ธรรมดา', dealer: 'อาเจ็ก รถตู้', location: 'กรุงเทพฯ', price: '690000', timeLeft: '1 วัน' ,promot:'🔥 ราคาพิเศษ',stock:6},
      { img: '/img/car11.jpg', title: 'Interactive Teaching', year: 2019, model: 'Toyota Hiace GL', rating: 4.7, details: ['เครื่องยนต์ดีเซล', 'แอร์เย็น'], kilometers: '50-55K กม.', gear: 'ออโต้', dealer: 'บจก. รถตู้เมืองกรุง', location: 'กรุงเทพฯ', price: '1050000', timeLeft: '4 วัน' ,promot:'ใหม่!!!',stock:9},
      { img: '/img/car12.jpg', title: 'Interactive Teaching', year: 2016, model: 'Toyota Commuter VIP', rating: 4.5, details: ['ภายในสวยแต่งครบ', 'ช่วงล่างนุ่ม'], kilometers: '85-90K กม.', gear: 'ออโต้', dealer: 'พี่ชัย รถตู้', location: 'นนทบุรี', price: '770000', timeLeft: '2 วัน',promot:'ใหม่!!!' ,stock:10},
      { img: '/img/car13.jpg', title: 'Interactive Teaching', year: 2018, model: 'Toyota Commuter VIP', rating: 4.6, details: ['พร้อมใช้งาน', 'เครื่องยนต์ดีช่วงล่างเยี่ยม'], kilometers: '65-70K กม.', gear: 'ธรรมดา', dealer: 'บจก. รถตู้ประหยัด', location: 'นครปฐม', price: '890000', timeLeft: '6 วัน' ,promot:'ใหม่!!!',stock:18},
  ];
 

// ฟังก์ชันสำหรับรัน Import ข้อมูล
export const importCars = async () => {
  try {
    const colRef = collection(db, "cars");
    for (const car of cars) {
      const docRef = await addDoc(colRef, car);
      console.log("เพิ่มรถสำเร็จ ID: ", docRef.id);
    }
    alert("นำเข้าข้อมูลทั้งหมดเรียบร้อยแล้ว!");
  } catch (e) {
    console.error("Error adding document: ", e);
  }
};

export { db, auth };
export default app;