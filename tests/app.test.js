const request = require('supertest');
const app = require('../src/index'); // Adjust path to your Express app

let token;

describe('Banking API', () => {
  test('Signup a new user', async () => {
    const res = await request(app)
      .post('/auth/signup')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
  });

  test('Login returns JWT', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    token = res.body.token;
  });

  test('Create an account', async () => {
    const res = await request(app)
      .post('/accounts')
      .set('Authorization', `Bearer ${token}`)
      .send({
        type: 'checking',
        initial_deposit: 500
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
  });

  test('Transfer funds between accounts', async () => {
    // Create two accounts first
    const acc1 = await request(app)
      .post('/accounts')
      .set('Authorization', `Bearer ${token}`)
      .send({ type: 'checking', initial_deposit: 1000 });

    const acc2 = await request(app)
      .post('/accounts')
      .set('Authorization', `Bearer ${token}`)
      .send({ type: 'savings', initial_deposit: 500 });

    const res = await request(app)
      .post('/transfer')
      .set('Authorization', `Bearer ${token}`)
      .send({
        from_account_id: acc1.body.id,
        to_account_id: acc2.body.id,
        amount: 200
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toMatch(/transfer successful/i);
  });
});