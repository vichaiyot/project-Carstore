import React, { useState, useEffect } from 'react';
import { db } from "../firebase"; 

import { 
  collection, 
  getDocs, 
  doc,  
  increment, 
  writeBatch 
} from "firebase/firestore";
import { useNavigate } from 'react-router-dom';

// ... (import อื่นๆ คงเดิม)

const ShoppingCart = () => {
  const [cars, setCars] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
 let navigate = useNavigate()
  useEffect(() => {
    const fetchCars = async () => {
      try {
        // ลบ importCars() ออกจากตรงนี้เพื่อป้องกันข้อมูลซ้ำซ้อน
        const querySnapshot = await getDocs(collection(db, "cars"));
        const carsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          // ตรวจสอบให้แน่ใจว่า price เป็นตัวเลขเสมอ
          price: typeof doc.data().price === 'string' 
            ? parseInt(doc.data().price.replace(/,/g, '')) 
            : doc.data().price
        }));
        setCars(carsData);
      } catch (error) {
        console.error("Error fetching cars: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  const addToCart = (product) => {
    // หาข้อมูลล่าสุดจาก State เพื่อเช็คสต็อกที่เหลือจริงๆ ในหน้าจอขณะนั้น
    const currentProduct = cars.find(c => c.id === product.id);
    if (!currentProduct || currentProduct.stock <= 0) {
      alert("สินค้าหมดแล้ว!");
      return;
    }

    const newOrder = {
      id: product.id,
      name: product.model,
      price: product.price
    };

    setOrders([...orders, newOrder]);

    // อัปเดตสต็อกใน UI (Local State)
    setCars(prevCars => prevCars.map(car => 
      car.id === product.id ? { ...car, stock: car.stock - 1 } : car
    ));
  };

  const handleConfirmOrder = async () => {
    if (orders.length === 0) return;

    try {
      const batch = writeBatch(db);
      
      
      const orderCounts = orders.reduce((acc, curr) => {
        acc[curr.id] = (acc[curr.id] || 0) + 1;
        return acc;
      }, {});

      Object.keys(orderCounts).forEach((carId) => {
        const carRef = doc(db, "cars", carId);
        batch.update(carRef, {
          stock: increment(-orderCounts[carId]) // ลดตามจำนวนที่สั่งจริง
        });
      });

      await batch.commit();
      alert("สั่งซื้อในระบบเรียบร้อย!");
      setOrders([]); 
      navigate("/Home");
    } catch (error) {
      console.error("Error updating stock: ", error);
      alert("เกิดข้อผิดพลาดในการเชื่อมต่อกับเซิร์ฟเวอร์");
    }
  };

 
  const subtotal = orders.reduce((sum, item) => sum + item.price, 0);
  const discount = subtotal * 0.10;
  const afterDiscount = subtotal - discount;
  const vat = afterDiscount * 0.07;
  const total = afterDiscount + vat;

  if (loading) return <p style={{ padding: '20px' }}>กำลังโหลดข้อมูลรถ...</p>;

  return (
    <main style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <div className="container">
        <h2 style={{ color: '#333' }}>🛒 รายการสินค้า</h2>
        <table border="1" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginBottom: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '10px' }}>ชื่อรุ่น / ยี่ห้อ</th>
              <th style={{ padding: '10px' }}>ราคา (บาท)</th>
              <th style={{ padding: '10px' }}>คงเหลือในคลัง</th>
              <th style={{ padding: '10px' }}>การปฏิบัติ</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((product) => (
              <tr key={product.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>
                  <strong>{product.model}</strong> <br/>
                  <small style={{ color: '#666' }}>{product.location}</small>
                </td>
                <td style={{ padding: '10px' }}>{product.price.toLocaleString()}</td>
                <td style={{ padding: '10px' }}>
                    <span style={{ color: product.stock > 0 ? 'black' : 'red', fontWeight: 'bold' }}>
                        {product.stock}
                    </span>
                </td>
                <td style={{ padding: '10px' }}>
                  <button 
                    disabled={product.stock <= 0}
                    onClick={() => addToCart(product)}
                    style={{ 
                        backgroundColor: product.stock > 0 ? '#28a745' : '#ccc', 
                        color: 'white', border: 'none', padding: '5px 15px', borderRadius: '4px', cursor: product.stock > 0 ? 'pointer' : 'not-allowed'
                    }}
                  >
                    {product.stock > 0 ? 'เพิ่มลงตะกร้า' : 'สินค้าหมด'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <hr style={{ margin: '30px 0' }} />

      <div className="summary" style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px', maxWidth: '450px' }}>
        <h3 style={{ borderBottom: '2px solid #333', paddingBottom: '10px' }}>ใบเสร็จสรุปรายการ</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {orders.length === 0 && <li style={{ color: '#999' }}>ยังไม่มีสินค้าในตะกร้า</li>}
          {orders.map((order, idx) => (
            <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>{idx + 1}. {order.name}</span>
              <span>{order.price.toLocaleString()}.-</span>
            </li>
          ))}
        </ul>
        
        <div style={{ borderTop: '1px dashed #ccc', marginTop: '15px', paddingTop: '10px' }}>
            <p style={{ display: 'flex', justifyContent: 'space-between' }}><span>ราคารวม:</span> <span>{subtotal.toLocaleString()} บาท</span></p>
            <p style={{ display: 'flex', justifyContent: 'space-between', color: 'red' }}><span>ส่วนลด (10%):</span> <span>-{discount.toLocaleString()} บาท</span></p>
            <h4 style={{ display: 'flex', justifyContent: 'space-between', color: '#d9534f' }}>
                <span>ยอดสุทธิ (รวม VAT):</span> 
                <span>{total.toLocaleString(undefined, { minimumFractionDigits: 2 })} บาท</span>
            </h4>
        </div>
        
        {orders.length > 0 && (
          <>
            <button 
                onClick={handleConfirmOrder}
                style={{ width: '100%', marginTop: '10px', padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
                ✅ ยืนยันการสั่งซื้อ (ตัดสต็อกจริง)
            </button>
            <button 
                onClick={() => window.location.reload()} 
                style={{ width: '100%', marginTop: '5px', padding: '10px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
                ล้างตะกร้า / คืนค่าสต็อก
            </button>
          </>
        )}
      </div>
    </main>
  );
};

export default ShoppingCart;