import { APIRequestContext } from '@playwright/test';

import { Booking } from '../dto/models.ts';

import { PatchBooking } from '../dto/Patch.ts';
import { test } from '../fixtures/fixtres';
import { expect } from '@playwright/test';


export default class BaseAPIReq 
    {

       protected request: APIRequestContext;
        constructor(request: APIRequestContext)
        {
            this.request = request;
        }

        async get(endpoint:string)
        {
        
               return  await this.request.get(endpoint,
                {
      headers:{

                     Accept: 'application/json',
                    'Content-Type': 'application/json'

                
            }

                }
               );
        }



        async post(endpoint:string, body:any)
        {
            return await this.request.post(endpoint, {
                data: body,
                headers:{
                     Accept: 'application/json',
                    'Content-Type': 'application/json'
                }
            });
        }




        async put(endpoint:string, body:any, token:string){


         return await this.request.put(endpoint, {

            data:body,
            headers:{
              
                'Cookie': `token=${token}`

            }

       

        });

    }


        async patch(endpoint:string, body:any, token:string){

         
            return await this.request.patch(endpoint, {

                   data: body,
        headers: {
            'Cookie': `token=${token}`
        }

        });

}


        async delete(endpoint:string, token:string){

            return await this.request.delete(endpoint, {
                headers: {
                    'Cookie': `token=${token}`
                }
            });
        }

    }
