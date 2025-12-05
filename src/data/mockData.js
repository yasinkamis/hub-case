export const initialDeliveries = [
  {
    id: '1',
    trackingNumber: 'KRG-2024-001',
    senderName: 'Ahmet Yılmaz',
    senderPhone: '05551234567',
    receiverName: 'Mehmet Demir',
    receiverPhone: '05559876543',
    receiverAddress: 'Atatürk Cad. No:45 Kadıköy/İstanbul',
    packageWeight: '2.5',
    packageDescription: 'Elektronik cihaz',
    deliveryDate: '2024-12-15',
    price: 110,
    status: 'Teslim Edildi',
    createdAt: '2024-12-01T10:30:00'
  },
  {
    id: '2',
    trackingNumber: 'KRG-2024-002',
    senderName: 'Ayşe Kaya',
    senderPhone: '05552223344',
    receiverName: 'Fatma Şahin',
    receiverPhone: '05558889977',
    receiverAddress: 'İstiklal Cad. No:123 Beyoğlu/İstanbul',
    packageWeight: '1.2',
    packageDescription: 'Kitap paketi',
    deliveryDate: '2024-12-10',
    price: 110,
    status: 'Teslim Edildi',
    createdAt: '2024-12-02T14:15:00'
  },
  {
    id: '3',
    trackingNumber: 'KRG-2024-003',
    senderName: 'Can Öztürk',
    senderPhone: '05556667788',
    receiverName: 'Zeynep Arslan',
    receiverPhone: '05553334455',
    receiverAddress: 'Bağdat Cad. No:789 Maltepe/İstanbul',
    packageWeight: '5.0',
    packageDescription: 'Giyim ürünleri',
    deliveryDate: '2024-12-05',
    price: 110,
    status: 'Teslim Edildi',
    createdAt: '2024-12-03T09:20:00'
  }
]

export const initialPickups = [
  {
    id: '1',
    trackingNumber: 'KRG-2024-101',
    senderName: 'Merve Yıldız',
    senderPhone: '05554445566',
    senderAddress: 'Cumhuriyet Mah. 5. Sok. No:12 Şişli/İstanbul',
    receiverName: 'Ali Vural',
    receiverPhone: '05557778899',
    packageWeight: '3.0',
    packageDescription: 'Hediye paketi',
    pickupDate: '2024-12-08',
    price: 100,
    status: 'Alındı',
    createdAt: '2024-12-01T11:00:00'
  },
  {
    id: '2',
    trackingNumber: 'KRG-2024-102',
    senderName: 'Emre Koç',
    senderPhone: '05551112233',
    senderAddress: 'Barbaros Bulvarı No:67 Beşiktaş/İstanbul',
    receiverName: 'Deniz Avcı',
    receiverPhone: '05559998877',
    packageWeight: '0.8',
    packageDescription: 'Dokümantasyon',
    pickupDate: '2024-12-12',
    price: 100,
    status: 'Alındı',
    createdAt: '2024-12-02T16:45:00'
  },
  {
    id: '3',
    trackingNumber: 'KRG-2024-103',
    senderName: 'Selin Yurt',
    senderPhone: '05556665544',
    senderAddress: 'Moda Cad. No:234 Kadıköy/İstanbul',
    receiverName: 'Burak Tekin',
    receiverPhone: '05552221133',
    packageWeight: '4.5',
    packageDescription: 'Elektronik eşya',
    pickupDate: '2024-12-07',
    price: 100,
    status: 'Alındı',
    createdAt: '2024-12-03T13:30:00'
  }
]
