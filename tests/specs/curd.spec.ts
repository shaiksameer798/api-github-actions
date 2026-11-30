import apidata from '../data/apidata.json';

import { test } from '../fixtures/fixtres';
import Logger from '../utils/Logger.ts';

import { Booking } from '../dto/models.ts';
import { PatchBooking } from '../dto/Patch.ts';

import { ResponseValidator } from '../validators/ResponseValidator.ts';

import { expect } from '@playwright/test';
import { RetryUtil } from '../utils/RetryUtil';

test("Id Parameter Test", async ({ request }) => {
    const response = await request.get('/booking');

    ResponseValidator.validateStatus(response, 200);
    if(response.ok()) {
        Logger.info("Id Parameter Test passed");
    } else {
        Logger.error("Id Parameter Test failed");
    }

});

test("Create booking", async ({ request , bookingAPI,tokensed , bookingId}) => {
    console.log(tokensed);



  


    Logger.info("Create booking API called");
    const bookingdata: Booking = apidata.postcall;
    const postRes = await bookingAPI.createBookingWithBody(bookingdata);
    console.log(await postRes.json());
    let ides=(await postRes.json()).bookingid;
    Logger.info("Create booking completed");



Logger.info("Booking created with ID: " + ides);

 const res = await RetryUtil.execute(() => bookingAPI.getBooking(ides), 3, 1000);
    console.log(await res.json());

    Logger.info("Booking retrieval completed");


    Logger.info("Booking Update started");
    const updateRes: Booking = apidata.Putcall;
    const updateResponse = await bookingAPI.updateBooking(updateRes, ides, tokensed);
    console.log(await updateResponse.json());
    Logger.info("Update booking completed");






    Logger.info("Booking Patch started");

  const patch: PatchBooking = {
            "firstname" : "shaik",
            "lastname" : "sameer"
        }
        const patchResponse = await bookingAPI.patchbooking(ides, patch, tokensed);
        console.log("Patch Response:");
        console.log(await patchResponse.json());
        Logger.info("Patch completed"); 
        expect(patchResponse.status()).toBe(200);

  

  
             Logger.info("Delete booking started");
             const deleteresponse=await bookingAPI.deleteBooking(ides, tokensed);


console.log(await deleteresponse.text());
expect(deleteresponse.status()).toBe(201);
             Logger.info("Delete booking completed");
});