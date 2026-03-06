import axios from "axios";
import * as cheerio from "cheerio";

export class TRMTool {

 async getTRM() {

   const url = "https://www.dolar-colombia.com/";

   const { data } = await axios.get(url);

   const $ = cheerio.load(data);

   const price = $(".exchange-rate").first().text();

   return `La TRM actual es ${price}`;
 }

}
