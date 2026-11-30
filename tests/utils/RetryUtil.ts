import { APIResponse } from '@playwright/test';

export class RetryUtil {
  static async execute(
    operation: () => Promise<APIResponse>,
    retries = 3,
    delay = 1000
  ): Promise<APIResponse> {
    let response: APIResponse;

    for (let attempt = 1; attempt <= retries; attempt++) {
      response = await operation();

      if (response.status() < 500) {
        return response;
      }

      console.log(
        `Attempt ${attempt} failed with status ${response.status()}`
      );

      await new Promise(resolve => setTimeout(resolve, delay));
    }

    throw new Error(
      `Request failed after ${retries} retries`
    );
  }
}