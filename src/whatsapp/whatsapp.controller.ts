import { Controller, Get, Post, Query, Body } from '@nestjs/common';

@Controller('webhook')
export class WhatsAppController {

 @Get()
 verify(
   @Query('hub.mode') mode,
   @Query('hub.verify_token') token,
   @Query('hub.challenge') challenge,
 ) {

   if (token === process.env.VERIFY_TOKEN) {
     return challenge;
   }

 }

 @Post()
 async receive(@Body() body) {

   const message =
     body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.text?.body;

   const phone =
     body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.from;

   console.log(message);

 }

}
