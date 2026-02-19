const {MongoClient}=require("mongodb")
const url = "mongodb://127.0.0.1:27017"
const dbName = "myDatabase";
const client = new MongoClient(url);
async function conenctDB(){
    try{
        await client.connect();
        console.log("connected succesfully");

        const db = client.db(dbName);
        console.log("Database Selected",db.databaseName)
    }
    catch(err){
        console.log("Error while connecting to DB", err)
    }
    finally{
        await client.close()
    }
}
conenctDB()