// API services layer: one function per business action, reused by both
// pure API tests and as fast UI test setup (Curriculum Session 17).
const { apiBaseURL } = require('../config/env');

async function getUser(request, id) {
  const response = await request.get(`${apiBaseURL}/users/${id}`);
  return response;
}

async function listUsers(request) {
  const response = await request.get(`${apiBaseURL}/users`);
  return response;
}

async function createPost(request, payload) {
  // JSONPlaceholder is a mock API: it accepts the POST and echoes an id back,
  // but does not actually persist the record. Good enough to demonstrate the
  // request/response/schema pattern without needing a real writable backend.
  const response = await request.post(`${apiBaseURL}/posts`, { data: payload });
  return response;
}

module.exports = { getUser, listUsers, createPost };
