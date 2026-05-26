export default async function handler(req, res) {

  if(req.method !== 'POST'){
    return res.status(405).json({
      error:'Method not allowed'
    })
  }

  const {

  lat,
  lng,
  massageName,
  skill,
  phone

} = req.body

  const TELEGRAM_TOKEN = '8770209732:AAHHiC-wWAU3F9UUG_KJ41QijPQSjvHlH1M'

  const CHAT_ID = 'vercel --prod2040033988'


  const mapLink =
    `https://maps.google.com/?q=${lat},${lng}`

 const text = `

KHÁCH MỚI ĐẶT MASSAGE

👤 Kỹ thuật viên:
${massageName}

💆 Dịch vụ:
${skill}

📞 Số điện thoại khách:
${phone}

📍 Vị trí khách:
https://maps.google.com/?q=${lat},${lng}

`

  try{

    await fetch(

      `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,

      {

        method:'POST',

        headers:{
          'Content-Type':'application/json'
        },

        body:JSON.stringify({

          chat_id:CHAT_ID,

          text

        })

      }

    )

    return res.status(200).json({
      success:true
    })

  }catch(error){

    return res.status(500).json({
      success:false
    })

  }

}