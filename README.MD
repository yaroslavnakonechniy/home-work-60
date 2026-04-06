This project is a basic HTTP server implemented using Node.js and Express.js.

Technologies
    Node.js
    Express.js

Project structure
    home-work-60/
    │
    ├── controllers/
    │   ├── userController.js
    │   └── articleController.js
    │
    ├── routes/
    │   ├── userRoutes.js
    │   └── articleRoutes.js
    │
    ├── app.js
    └── package.json

Installation and launch
    Clone the repository
        git clone git@github.com:yaroslavnakonechniy/home-work-60.git
        cd <project-folder>
    Install dependencies
        npm install
    Start the server
        node app.js
    The server will be available:
        http://localhost:3000

API Routes

/: The main route, returning "Get root route".

/users: Route for users:

GET: "Get users route".

POST: "Post users route".
/users/:userId: Route for a single user:

GET: "Get user by Id route: {userId}".
PUT: "Put user by Id route: {userId}".
DELETE: "Delete user by Id route: {userId}".
/articles: Route for articles:

GET: "Get articles route".
POST: "Post articles route".
/articles/:articleId: Route for a single article:

GET: "Get article by Id route: {articleId}".
PUT: "Put article by Id route: {articleId}".
DELETE: "Delete article by Id route: {articleId}".
