/*
Express:



it is used to :
build webservers

create rest AIPS

handle routing 
use middle ware
connect with database like mongoDB
steps to istall express:


----Project:---

mkdir express(creating a folder)
cd express(opening express folder)

step 2:
Intialize Node project
npm init -y

step 3:
install express
npm install express

step 4:
create basic express application
ex:hello world
*/
/*
start server
2)Routing :
routing meand hanlding different URLS.

GET Route
app.get('/about',(req,res)=>{
    res.send('About Page')
});
\
POST Route
app.post('/login',(req,res)=>{
    res.send("Login successful");
    });
Multiple routes:
app.get('/',(req, res)=>{
    res.send('Home Page');
});


app.get('/contact',(req, res)=>{
    res.send("contact");
    });

*/

/*
|-server.js
|-package.js
|
|-router
|

*/
/*
CURL command to register a user
curl -x POST http://ocalhost:5000/register -H "Content-Type: application/json" -d "{\"username\":\"Jack\",\"email\":\"Jack\",\"email\":\"Jack@example.com\",\"password\":\"123456\"}"

cmd to check user authentication
curl -X POST http://localhost:

*/