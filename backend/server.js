const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// اتصال به دیتابیس MySQL
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hotel_db',
});

db.connect(err => {
  if (err) {
    console.error('❌ Error connecting to MySQL:', err);
  } else {
    console.log('✅ Connected to MySQL');
  }
});

// 📥 API برای ذخیره رزرو
app.post('/api/reserve', (req, res) => {
  const data = req.body;

  const query = `
    INSERT INTO reservations (
      first_name, last_name, email, phone_number, id_number,
      check_in, guests, room_type, meal_option,
      nights, total_price
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.firstName,
    data.lastName,
    data.email,
    data.phoneNumber,
    data.idNumber,
    data.checkIn,
    data.guests,
    data.roomType,
    data.mealOption,
    data.nights,
    data.totalPrice,
  ];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('❌ Error saving reservation:', err.sqlMessage);
      return res.status(500).send('Error saving reservation');
    }

    console.log('✅ Reservation saved');
    res.status(200).send('Reservation saved successfully');
  });
});

// 💳 API برای ذخیره پرداخت
app.post('/api/payment', (req, res) => {
  const data = req.body;
  const trackingCode = `PMT-${Math.floor(100000 + Math.random() * 900000)}`;

  const query = `
    INSERT INTO payments (
      reservation_email, card_last4, card_holder, paid_amount, tracking_code
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  const values = [
    data.reservation_email,
    String(data.card_last4 ?? '').slice(-4), // never store the full card number
    data.card_holder,
    data.paid_amount,
    trackingCode,
  ];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('❌ Error saving payment:', err.sqlMessage);
      return res.status(500).send('Error saving payment');
    }

    console.log('✅ Payment saved');
    res.status(200).json({
      message: 'Payment saved successfully',
      trackingCode,
    });
  });
});

// شروع سرور
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
