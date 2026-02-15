# 🏫 Classroom Management API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![dotenv](https://img.shields.io/badge/dotenv-ECD53F?style=for-the-badge&logo=dotenv&logoColor=black)

Demonstrates one-to-many relationships and unique email validation.

------------------------------------------------------------------------

## 🚀 Features

-   Unique Student Email
-   Delete Student Route
-   Populate Students inside Classroom

------------------------------------------------------------------------

## 📌 Duplicate Email Error

``` json
{
  "success": false,
  "message": "Email already exists. Please use another email."
}
```

------------------------------------------------------------------------

## 📌 Populate Example

``` json
{
  "success": true,
  "data": [
    {
      "name": "Node.js Class",
      "students": [
        {
          "name": "Yousef",
          "email": "yousef@gmail.com"
        }
      ]
    }
  ]
}
```
