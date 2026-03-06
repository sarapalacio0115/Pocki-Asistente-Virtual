import axios from "axios";

export class WhatsAppService {

 async sendMessage(phone: string, text: string) {

   await axios.post(
     `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_ID}/messages`,
     {
       messaging_product: "whatsapp",
       to: phone,
       text: { body: text },
     },
     {
       headers: {
         Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
       },
     }
   );

 }

}
