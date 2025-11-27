import React, { useState } from 'react';

// ข้อมูลสินค้า
const productsData = [
  {
    id: 1,
    name: 'คีย์บอร์ดเกมมิ่ง RGB Mechanical',
    category: 'อุปกรณ์เสริม',
    price: 2490,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&h=400&fit=crop',
    description: 'คีย์บอร์ดเกมมิ่งไฟ RGB แบบเมคานิคอล Switch น้ำเงิน',
    stock: 15,
    icon: '⌨️'
  },
  {
    id: 2,
    name: 'เมาส์ไร้สาย Gaming Pro',
    category: 'อุปกรณ์เสริม',
    price: 1290,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=400&fit=crop',
    description: 'เมาส์ไร้สาย DPI 16000 พร้อมไฟ RGB 7 สี',
    stock: 23,
    icon: '🖱️'
  },
  {
    id: 3,
    name: 'หูฟังเกมมิ่ง 7.1 Surround',
    category: 'อุปกรณ์เสริม',
    price: 1890,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=500&h=400&fit=crop',
    description: 'หูฟังเกมมิ่ง Surround 7.1 พร้อมไมค์แบบถอดได้',
    stock: 12,
    icon: '🎧'
  },
  {
    id: 4,
    name: 'จอมอนิเตอร์ 27" 144Hz IPS',
    category: 'จอมอนิเตอร์',
    price: 8990,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=400&fit=crop',
    description: 'จอเกมมิ่ง 27 นิ้ว 144Hz IPS Panel Full HD',
    stock: 8,
    icon: '🖥️'
  },
  {
    id: 5,
    name: 'SSD 1TB NVMe Gen4',
    category: 'ฮาร์ดแวร์',
    price: 3290,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500&h=400&fit=crop',
    description: 'SSD NVMe Gen4 ความเร็วสูง อ่าน 7000MB/s เขียน 5000MB/s',
    stock: 30,
    icon: '💾'
  },
  {
    id: 6,
    name: 'RAM DDR4 16GB (8GBx2) RGB',
    category: 'ฮาร์ดแวร์',
    price: 2490,
    rating: 4.5,
    image: 'https://media-cdn.bnn.in.th/108709/thermaltake-RAM-PC-toughram-xg-rgb-1.jpg',
    description: 'RAM DDR4 16GB 3200MHz RGB Dual Channel',
    stock: 25,
    icon: '🔧'
  },
  {
    id: 7,
    name: 'เว็บแคม Full HD 1080p 60FPS',
    category: 'อุปกรณ์เสริม',
    price: 1590,
    rating: 4.4,
    image: 'data:image/jpeg;base64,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',
    description: 'กล้องเว็บแคม Full HD 1080p 60FPS พร้อมไมค์คุณภาพสูง',
    stock: 18,
    icon: '📷'
  },
  {
    id: 8,
    name: 'แผ่นรองเมาส์ RGB XL 90x40cm',
    category: 'อุปกรณ์เสริม',
    price: 590,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&h=400&fit=crop',
    description: 'แผ่นรองเมาส์ขนาดใหญ่ ไฟ RGB 16 ล้านสี กันน้ำ',
    stock: 40,
    icon: '📦'
  }
];

const categories = ['ทั้งหมด', 'อุปกรณ์เสริม', 'จอมอนิเตอร์', 'ฮาร์ดแวร์'];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [notification, setNotification] = useState('');

  const filteredProducts = productsData.filter(product => {
    const matchCategory = selectedCategory === 'ทั้งหมด' || product.category === selectedCategory;
    const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
      showNotification(`เพิ่ม ${product.name} แล้ว (${existingItem.quantity + 1} ชิ้น)`);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      showNotification(`เพิ่ม ${product.name} ลงตะกร้าแล้ว`);
    }
  };

  const removeFromCart = (productId) => {
    const item = cart.find(item => item.id === productId);
    setCart(cart.filter(item => item.id !== productId));
    if (item) {
      showNotification(`ลบ ${item.name} ออกจากตะกร้าแล้ว`);
    }
  };

  const updateQuantity = (productId, change) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + change;
        if (newQuantity <= 0) {
          removeFromCart(productId);
          return item;
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    notification: {
      position: 'fixed',
      top: '20px',
      right: '20px',
      background: 'linear-gradient(135deg, #10b981, #059669)',
      color: 'white',
      padding: '16px 24px',
      borderRadius: '12px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
      fontWeight: '600',
      zIndex: 1000,
      animation: 'slideIn 0.3s ease-out'
    },
    header: {
      background: 'white',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '20px 24px'
    },
    headerContent: {
      maxWidth: '1400px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '20px'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    logoIcon: {
      fontSize: '40px'
    },
    logoText: {
      fontSize: '28px',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    cartButton: {
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: 'white',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      position: 'relative',
      boxShadow: '0 4px 15px rgba(59,130,246,0.3)',
      transition: 'transform 0.3s'
    },
    badge: {
      position: 'absolute',
      top: '-8px',
      right: '-8px',
      background: '#ef4444',
      color: 'white',
      borderRadius: '50%',
      width: '24px',
      height: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: '700'
    },
    searchContainer: {
      position: 'relative',
      marginTop: '20px',
      width: '100%'
    },
    searchInput: {
      width: '100%',
      padding: '16px 16px 16px 48px',
      border: '2px solid #e5e7eb',
      borderRadius: '12px',
      fontSize: '16px',
      outline: 'none'
    },
    searchIcon: {
      position: 'absolute',
      left: '16px',
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '20px'
    },
    section: {
      maxWidth: '1400px',
      margin: '24px auto',
      padding: '0 24px'
    },
    categoryHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '16px',
      fontSize: '18px',
      fontWeight: '700'
    },
    categoryButtons: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px'
    },
    categoryBtn: {
      padding: '12px 24px',
      border: '2px solid #e5e7eb',
      background: 'white',
      borderRadius: '24px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s'
    },
    categoryBtnActive: {
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: 'white',
      border: 'none',
      boxShadow: '0 4px 15px rgba(59,130,246,0.3)'
    },
    productsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '24px'
    },
    productCard: {
      background: 'white',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      transition: 'transform 0.3s',
      cursor: 'pointer'
    },
    productImage: {
      width: '100%',
      height: '220px',
      objectFit: 'cover'
    },
    productContent: {
      padding: '20px'
    },
    productHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '12px'
    },
    productCategory: {
      background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
      color: '#1e40af',
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '600'
    },
    productName: {
      fontSize: '18px',
      fontWeight: '700',
      color: '#1f2937',
      marginBottom: '8px'
    },
    productDesc: {
      fontSize: '14px',
      color: '#6b7280',
      marginBottom: '16px'
    },
    productPrice: {
      fontSize: '28px',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    addBtn: {
      width: '100%',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: 'white',
      border: 'none',
      padding: '14px',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      marginTop: '12px',
      transition: 'all 0.3s'
    },
    overlay: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.5)',
      zIndex: 999
    },
    cartSidebar: {
      position: 'fixed',
      right: 0,
      top: 0,
      height: '100%',
      width: '450px',
      maxWidth: '100%',
      background: 'white',
      boxShadow: '-4px 0 20px rgba(0,0,0,0.15)',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column'
    },
    cartHeader: {
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: 'white',
      padding: '24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    cartItems: {
      flex: 1,
      overflowY: 'auto',
      padding: '20px'
    },
    cartItem: {
      display: 'flex',
      gap: '16px',
      background: '#f9fafb',
      padding: '16px',
      borderRadius: '12px',
      marginBottom: '16px'
    },
    cartItemImage: {
      width: '80px',
      height: '80px',
      objectFit: 'cover',
      borderRadius: '8px'
    },
    quantityControls: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'white',
      padding: '6px 12px',
      borderRadius: '8px',
      border: '2px solid #e5e7eb'
    },
    quantityBtn: {
      background: '#3b82f6',
      color: 'white',
      border: 'none',
      width: '28px',
      height: '28px',
      borderRadius: '6px',
      fontSize: '18px',
      cursor: 'pointer'
    },
    cartFooter: {
      borderTop: '2px solid #e5e7eb',
      padding: '24px',
      background: '#f9fafb'
    },
    checkoutBtn: {
      width: '100%',
      background: 'linear-gradient(135deg, #10b981, #059669)',
      color: 'white',
      border: 'none',
      padding: '16px',
      borderRadius: '12px',
      fontSize: '18px',
      fontWeight: '700',
      cursor: 'pointer',
      marginTop: '20px'
    }
  };

  return (
    <div style={styles.container}>
      {notification && (
        <div style={styles.notification}>
          ✓ {notification}
        </div>
      )}

      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>💻</span>
            <h1 style={styles.logoText}>TechStore Pro</h1>
          </div>
          
          <button onClick={() => setShowCart(!showCart)} style={styles.cartButton}>
            🛒 <span>ตะกร้า</span>
            {totalItems > 0 && (
              <span style={styles.badge}>{totalItems}</span>
            )}
          </button>
        </div>

        <div style={styles.searchContainer}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="ค้นหาสินค้า อุปกรณ์คอมพิวเตอร์..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
        </div>
      </header>

      <div style={styles.section}>
        <div style={styles.categoryHeader}>
          <span>📋</span>
          <span>หมวดหมู่สินค้า</span>
        </div>
        <div style={styles.categoryButtons}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={selectedCategory === category ? {...styles.categoryBtn, ...styles.categoryBtnActive} : styles.categoryBtn}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={{marginBottom: '24px', fontSize: '28px', fontWeight: '800'}}>
          สินค้าทั้งหมด ({filteredProducts.length} รายการ)
        </h2>
        
        <div style={styles.productsGrid}>
          {filteredProducts.map(product => (
            <div key={product.id} style={styles.productCard}>
              <img src={product.image} alt={product.name} style={styles.productImage} />
              
              <div style={styles.productContent}>
                <div style={styles.productHeader}>
                  <span style={styles.productCategory}>{product.category}</span>
                  <div>⭐ {product.rating}</div>
                </div>
                
                <h3 style={styles.productName}>{product.name}</h3>
                <p style={styles.productDesc}>{product.description}</p>
                
                <div>
                  <span style={styles.productPrice}>฿{product.price.toLocaleString()}</span>
                  <p style={{fontSize: '13px', color: '#6b7280', margin: '4px 0'}}>
                    คงเหลือ: {product.stock} ชิ้น
                  </p>
                </div>
                
                <button onClick={() => addToCart(product)} style={styles.addBtn}>
                  🛒 เพิ่มลงตะกร้า
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showCart && (
        <>
          <div style={styles.overlay} onClick={() => setShowCart(false)} />
          <div style={styles.cartSidebar}>
            <div style={styles.cartHeader}>
              <h2>🛒 ตะกร้าสินค้า ({totalItems})</h2>
              <button onClick={() => setShowCart(false)} style={{background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '20px'}}>
                ✕
              </button>
            </div>

            <div style={styles.cartItems}>
              {cart.length === 0 ? (
                <div style={{textAlign: 'center', padding: '60px 20px', color: '#9ca3af'}}>
                  <div style={{fontSize: '64px', marginBottom: '16px'}}>🛒</div>
                  <p style={{fontSize: '18px', fontWeight: '600', color: '#4b5563'}}>ตะกร้าว่างเปล่า</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} style={styles.cartItem}>
                    <img src={item.image} alt={item.name} style={styles.cartItemImage} />
                    <div style={{flex: 1}}>
                      <h3 style={{fontSize: '16px', fontWeight: '700', marginBottom: '8px'}}>{item.name}</h3>
                      <p style={{color: '#3b82f6', fontWeight: '600', marginBottom: '12px'}}>
                        ฿{item.price.toLocaleString()}
                      </p>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <div style={styles.quantityControls}>
                          <button onClick={() => updateQuantity(item.id, -1)} style={styles.quantityBtn}>-</button>
                          <span style={{fontWeight: '700'}}>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} style={styles.quantityBtn}>+</button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} style={{background: 'none', border: 'none', color: '#ef4444', fontWeight: '600', cursor: 'pointer'}}>
                          ลบ
                        </button>
                      </div>
                    </div>
                    <div style={{fontSize: '18px', fontWeight: '800', alignSelf: 'center'}}>
                      ฿{(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div style={styles.cartFooter}>
                <div style={{marginBottom: '12px', display: 'flex', justifyContent: 'space-between'}}>
                  <span>ยอดรวม ({totalItems} รายการ)</span>
                  <span>฿{totalPrice.toLocaleString()}</span>
                </div>
                <div style={{marginBottom: '12px', display: 'flex', justifyContent: 'space-between'}}>
                  <span>ค่าจัดส่ง</span>
                  <span style={{color: '#10b981', fontWeight: '700'}}>ฟรี</span>
                </div>
                <div style={{paddingTop: '12px', borderTop: '2px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: '800'}}>
                  <span>ยอดชำระทั้งหมด</span>
                  <span>฿{totalPrice.toLocaleString()}</span>
                </div>
                <button style={styles.checkoutBtn}>
                  💳 ชำระเงิน
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;