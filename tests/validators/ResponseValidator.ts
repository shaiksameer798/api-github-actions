import { expect, APIResponse } from '@playwright/test';


export class ResponseValidator {

  static  validateStatus(
    response: APIResponse,
    expectedStatus: number
  ) : void {
    expect(response.status()).toBe(expectedStatus);
  }

   static   validateStatusText(
    response: APIResponse,
    expectedStatusText: string
  ) : void {
    expect(response.statusText()).toBe(expectedStatusText);
  }



}