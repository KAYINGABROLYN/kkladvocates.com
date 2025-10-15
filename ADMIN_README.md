## Admin quick notes

- Default admin is created on first run (username: admin, password: admin123). Change it immediately via /api/auth/register and remove the default user after.
- To create a user through API:

POST /api/auth/register
{
  "username": "admin2",
  "password": "strongpassword"
}

- To login:
POST /api/auth/login
{
  "username":"admin",
  "password":"admin123"
}
-> returns { token }

Use: Authorization: Bearer <token> for protected routes (e.g. POST /api/blogs)
