const express = require('express');
const path = require('path');
const axios = require('axios');
require('dotenv').config(); // Membaca file .env di baris paling pertama

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

const SHIPPING_API_KEY = process.env.KOMERCE_SHIPPING_KEY;
const PAYMENT_API_KEY = process.env.KOMERCE_PAYMENT_KEY; // Siap digunakan untuk fitur transaksi/QRIS nanti

const BASE_URL = 'https://staging.collaborator.komerce.id/api/v1';

const shippingHeaders = {
    headers: {
        'Authorization': `Bearer ${SHIPPING_API_KEY}`,
        'Content-Type': 'application/json'
    }
};

app.get('/api/provinces', async (req, res) => {
    try {
        const response = await axios.get(`${BASE_URL}/destination/provinces`, shippingHeaders);
        res.json(response.data.data || response.data);
    } catch (err) {
        console.error("Error Komerce Provinces:", err.message);
        res.status(500).json({ error: "Gagal mengambil data provinsi asli" });
    }
});

app.get('/api/cities/:provinceId', async (req, res) => {
    const provinceId = req.params.provinceId;
    try {
        const response = await axios.get(`${BASE_URL}/destination/cities?province_id=${provinceId}`, shippingHeaders);
        res.json(response.data.data || response.data);
    } catch (err) {
        console.error("Error Komerce Cities:", err.message);
        res.status(500).json({ error: "Gagal mengambil data kota asli" });
    }
});

app.post('/api/cost', async (req, res) => {
    const { destination_id, couriers } = req.body;
    
    // Ambil kode kurir pertama (misal: 'jne', 'jnt', 'sicepat'), default ke 'jne' jika kosong
    const courierCode = (couriers && couriers[0]) ? couriers[0].toLowerCase() : 'jne';

    try {
        const response = await axios.post(`${BASE_URL}/shipping/check-cost`, {
            origin_id: '152', // Jalankan simulasi asal toko lo (Sesuaikan ID Kecamatan asal jika perlu)
            destination_id: destination_id, // ID tujuan dikirim langsung dari frontend dropdown
            weight: 1000, // Berat default diatur ke 1000 gram (1kg)
            courier: courierCode
        }, shippingHeaders);

        res.json(response.data.data || response.data);
    } catch (err) {
        console.error("Error Komerce Cost:", err.message);
        res.status(500).json({ error: "Gagal menghitung ongkos kirim asli" });
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Server jalan! Buka di browser: http://localhost:${PORT}`);
});