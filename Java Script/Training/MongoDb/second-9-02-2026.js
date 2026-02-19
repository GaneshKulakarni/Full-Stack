/*
mongoDb access control

Access Control?
Access control defines who can access MongoDb and what actions they can perform on the database.

MobngoDb provides control has two main parts:

1)Authentications--->verfiy user identity
2)Authorization--->controls user permissions

Authentication :
Authentication verifies MongoDb users  identity using username and password with authentication database.

if credintials are valid then access granted other wise credintials are invalid then access denied.


Enabling authentication
1)create admin user
2)enable authentication
3)restart MongoDb with --auth
4)Login using redentials

examples authentication command:

bash:
mongo -u admin123 --authenticationDatabse admin

Authorization in MongoDb:
Autherization decides what a user can do after authentication.

ex:
can user read data 
can user write data
can user create collections
can user manage users

MongoDb Authorization :
mongoDb users role based access control(RBAC)

users--> assigned roles --> grant previlige

RBAC assigns roles to users and each to defines premissions 

why RBAC?
RBAC is secure,scalable,easy manage permissions and prevents misuse of admin access


Built in mongoDb roles :
Database level Roles:
-->resad--read only data
-->ReadWrite--read and write data
-->dbAdmin--manage database
userAdmin--manges users and roles

Cluster Level Roles:
-->Root -- full acess
-->cluster admin --cluster operations
-->userAdmin manage users
-->readWrite -- REad and write on all Db's


ex:
createing user with RBAC:

ab,createUser({
user: "apUser",
pwd:"app123",
roes:[{roles:"readWrite",db:"appDB"}]
)

Acess control flow to MongoDb:
1)User Connects to MongoDB
2)authentication checks the dredentials
3)Autherization cjeck roles
4)MongoDB alloes or denies permission

Common Acess Control Errors:

error                    meaning

authentication           ivalid credentials
authorization            missing role
unauthorized commands    previlige not granted
*/

