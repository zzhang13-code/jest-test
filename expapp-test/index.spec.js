const request = require('supertest');
const app = require('./index');
describe('Test todo methods', () => {
  it('Returns all todos', async () => {
    const response = await request(app).get('/todo').expect(200);
    expect(response.body.length).toBe(3);
  });
  it('Returns a todo with id 2', async () => {
    const response = await request(app).get('/todo/2').expect(200);
    expect(response.body.name).toBe('Get pizza for dinner');
  });
});
describe('Test responses from querying external API', () => {
  it('Should retrieve a random Chuck Norris joke', async () => {
    const response = await request(app).get('/joke').expect(200);
    expect(JSON.parse(response.text).value).toBeTruthy();
  });
  it('No 2 Chuck Norris jokes will be the same', async () => {
    const first = await request(app).get('/joke').expect(200);
    const second = await request(app).get('/joke').expect(200);
    expect(JSON.parse(first.text).value === JSON.parse(second.text).value).toBeFalsy();
  });
});
