const request = require('supertest');
const server = require('./server');

describe('GET /', () => {
    it('should return Hello World', (done) => {
        request(server)
            .get('/')
            .expect(200, 'Hello World! Node.js CI/CD Pipeline Success!', done);
    });

    after((done) => {
        server.close(done);
    });
});