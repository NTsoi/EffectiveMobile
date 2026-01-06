Регистрация пользователя
POST /api/users/register
http://localhost:3000/api/users/register
{
  "fullName": "name",
  "birthDate": "yyyy-m-d",
  "email": "mail@mail.com",
  "password": "*****"
}


Авторизация
POST /api/users/login
http://localhost:3000/api/users/login
{
  "email": "ivan@test.com",
  "password": "123456"
}

OR

{
  "email": "nadya@test.com",
  "password": "11111"
}


Получить пользователя по ID
http://localhost:3000/api/users/1
Authorization: Bearer <TOKEN>


Получить список пользователей (ТОЛЬКО ADMIN)
http://localhost:3000/api/users
Authorization: Bearer <ADMIN_TOKEN>



Заблокировать пользователя
http://localhost:3000/api/users/{id}/block
Authorization: Bearer <TOKEN>


