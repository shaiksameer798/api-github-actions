

import { Booking } from '../dto/models.ts';

import { PatchBooking } from '../dto/Patch.ts';

import BaseAPIReq from '../api/BaseAPIReq.ts';
import { test } from '../fixtures/fixtres';
import { expect } from '@playwright/test';

 import { RetryUtil } from '../utils/RetryUtil';
export default class BookingAPI extends BaseAPIReq
{
   



 async getBooking(bookingId: number) {
  return this.get(`/booking/${bookingId}`);
}


     async createBookingWithBody(body: Booking)
     {

         const curl=await this.post('/booking', body);


     return curl;
     }



     async updateBooking( body: Booking, bookingId:number, token:string)
     {

        const curl=await this.put('/booking/'+ bookingId, body, token);
        return curl;
     }



     async  patchbooking(bookingId:number, body: PatchBooking, token:string)
     {

        const curl = await this.patch('/booking/' + bookingId, body, token);
     return curl;
     }


      async deleteBooking(bookingId:number, token:string)
      {
         const curl = await this.delete('/booking/' + bookingId, token);
         return curl;
      




      }


}