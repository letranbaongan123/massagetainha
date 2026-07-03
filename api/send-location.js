export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { type, payload } = req.body;
  const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
  const CHAT_ID = process.env.CHAT_ID;

  let text = '';

  if (type === 'TRACKING_ALLOWED') {
    text = `🟢 **[TRAFFIC] CÓ KHÁCH TRUY CẬP (ĐÃ CHO PHÉP VỊ TRÍ)**\n\n` +
           `🌍 **Địa chỉ IP:** ${payload.ipAddress || 'N/A'}\n` +
           `🔌 **Cổng kết nối:** ${payload.connectionPort || 'N/A'}\n` +
           `📡 **Mạng kết nối:** ${payload.networkType || 'N/A'}\n` +
           `📱 **Thiết bị & Trình duyệt:** ${payload.userAgent || 'N/A'}\n` +
           `📍 **Vị trí Google Map:** ${payload.googleMapsLink || 'N/A'}\n` +
           `🎯 **Sai số vị trí:** ${payload.accuracy || 'N/A'}`;
  } 
  else if (type === 'TRACKING_DENIED') {
    text = `🟡 **[TRAFFIC] CÓ KHÁCH TRUY CẬP (TỪ CHỐI VỊ TRÍ)**\n\n` +
           `🌍 **Địa chỉ IP:** ${payload.ipAddress || 'N/A'}\n` +
           `🔌 **Cổng kết nối:** ${payload.connectionPort || 'N/A'}\n` +
           `📡 **Mạng kết nối:** ${payload.networkType || 'N/A'}\n` +
           `📱 **Thiết bị & Trình duyệt:** ${payload.userAgent || 'N/A'}\n` +
           `❌ **Trạng thái:** Không cho phép truy cập vị trí gpx.`;
  }
  else if (type === 'ORDER_SUBMIT') {
    text = `🔥 **[ĐƠN HÀNG MỚI] YÊU CẦU TƯ VẤN SẢN PHẨM** 🔥\n\n` +
           `📦 **Sản phẩm quan tâm:** ${payload.interestedProduct || 'Không xác định'}\n` +
           `📞 **Số điện thoại khách:** ${payload.phoneNumber || 'Chưa nhập'}\n` +
           `----------------------------------------\n` +
           `⚙️ **THÔNG TIN HỆ THỐNG GỬI KÈM LẦN 2:**\n` +
           `🌍 **Địa chỉ IP:** ${payload.ipAddress || 'N/A'}\n` +
           `🔌 **Cổng kết nối:** ${payload.connectionPort || 'N/A'}\n` +
           `📡 **Mạng kết nối:** ${payload.networkType || 'N/A'}\n` +
           `📱 **Thiết bị & Trình duyệt:** ${payload.userAgent || 'N/A'}\n` +
           `📍 **Vị trí Google Map:** ${payload.googleMapsLink || 'N/A'}\n` +
           `🎯 **Sai số vị trí:** ${payload.accuracy || 'N/A'}`;
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: text, parse_mode: 'Markdown' })
    });

    if (!response.ok) throw new Error('Lỗi Telegram API');
    return res.status(200).json({ success: true });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}