import { APIRequestContext } from '@playwright/test';
import BaseAPIReq from '../api/BaseAPIReq';

export default class TokenManager extends BaseAPIReq {
  constructor(request: APIRequestContext) {
    super(request);
  }

  async token() {
    const auth = await this.request.post('/auth', {
      data: {
        username: process.env.USERNAME,
        password: process.env.PASSWORD,
      },
    });

    const authBody = await auth.json();

    return authBody.token;
  }
}