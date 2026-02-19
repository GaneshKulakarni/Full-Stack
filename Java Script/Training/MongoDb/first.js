//NoSQL

/*
--it is a category  of data base designed to handle large volumes of data ,high speed flexible data structure.

--unlike traditional SQL databases, NoSQL databases do not use fixed schemas and optimized for scalability and performance.
##Characteristics of NOSQL:

* Schemaless or flexible schema.
*Supports bigdata.
* highly scalable.
*handles unstructered ,semi -structured ,and structured data.
* faster read/write operations. for large datasets.
* sitributed across multiple servers

##NoSQL Database Types:

*Document based database 

##Features :
---flexible schema
---easy to store nested data
---popular for web applications 

ex:
mongodb
couch db
ex:{
name:"Akhil",
age:"25",
Skills:["JavaScript","NodeJS","MongoDB"]
}

##Key-Value database:
stores data in key vakue pairs:

Features:
--very fast
--simple structure
--usrd for caching

##When to Use NoSQL Databases:
Handling BigData :
--lasrge data sets(mililions or billions)
high scalable required
--social media platorms
--streaimg services
when we need flexible or changing
--startups projects
--rapid development apps
when we need realtime performancec
--gaming apps
--chat applications
storing unstructured data:
--images
--logs
--sensors data
cloud native apllications

#When not to use NoSQL Databases:
    --banking or financial systems storing required consistency
    --highly structural database
    --complex operations needed

##MongoDB:
    MongoDb is a NoSQL,document-oriented database that stires data in JSON -like document instead of tables and rows.
    It is designed for scalability,flexibility data storage,and high performance.

##Document-Oriented database:
----A socument oriented database stores data in documents similar to JSON objects.

-----document are stored in JSON/BSON format
-----no fixed schema
-----supports nested objects and arrays
-----easy to use with modren programming languages

##MongoDb Arachitecture:
**Main Components:**
--> Database: Stores collections.
--> Collections: Group of documents.
--> Document: single data record.

Data Types:
-Boolean
-Array
-Numer
-Boolean
-object
-Data
-ObjectId
-Null

ex:{
"name":"Akhila",
"Sills":["JavaScript","NodeJS","MongoDB"],
"isActive":true,
"Joined on":new Data()
}

## MongoDb terms:
-->Document: A crecord stored in JSON format
-->Collection: A group of documets
--> _id: uniqu =e identifier for each document
BSON-->  Binary json used for MongoDb
*Index: improves query speed 
*Cursoe: pointer to query results
*Replica set:Group of servers with same data
*Shard: A partition of database data
*Aggrigation:process of analysing dta
*/

/*
#Data Modelling:

Data modelling is the process of structuring data in a database to ensure efficient storage,retrieval,and management.

--> Goals of data modellling
-->high performance
--> scalability
-->data consitency
-->easy maintainance
-->match real world entities

##Schema design:

A schema defines how dat is organized in collections and documnets.

In mongoDB schema is synamic.
Documents in same colections can hace different fields.

schema daesign bsed on appplications queries
a)Design based on application queries.
b)Minimizing joins.
c)prefer read efficiency over write efficiency.
d)balance between embeeding and referencing .
e)Avoid enbounded documents growth.

Ex:
{
"_id" :"Akhils",
"name":"Akhil",
"email":Akhil@gmial.com,
"age":21}

 
Embedded documents:

An Embeedded documnet store realted dta inside the same document.

Ex:
{
"_id":1,
"name":"order345"
"items":[{"product":"phone","price":15000},
{'product":"case","price":500}]
}

Advantages:

This performs fasternread operations
This gives simple data access.


References:

Storing related adata in seaparate documents and link using ids

Ex:usercollections{
"_id":101,
"userID":1,
"amount ":2000}

Advantages:
Avoids duplication
Suittable for large datasets
better for many-too-many relationships

Data modelling patterns:

1)one to one
user and profile

{
"_id":1,
"name":"Ganesh",
profile:{
"dob":"28-09-1999",
"gender":"Male"}
}

#Subet patterns:

stores frequntly accessed dta inside the main document

Ex:
{
"_id":1,
"Product":"Laptop",
"topReview":[
{"user":"A","rating":5},
{"user":"B","rating":4}
]
}


extend refernce patterns:

store refernce along with important duplicated fields 

ex:

 */