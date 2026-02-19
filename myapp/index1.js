const {MongoClient} = require("mongodb")
const url = "mongodb://127.0.0.1:27017"
const client = new MongoClient(url)
async function main(){
    try{
        await client.connect()
        console.log("connected to MongoDB DataBase")

        const db = client.db("Company")
        const collection = db.collection("employees")

        //insert
        await collection.insertMany([
            {
                name:"kunal kushwaha",
                age:24,
                city:"nagpur",
                salary:150000
            },
            {
                name:"Priya",
                age:24,
                city:"pune",
                salary:50000

            },
            {
                name:"rahul",
                age:25,
                city:"mumbai",
                salary:100000
            }
        ]);
        console.log("Employees Data Inserted");
        //read data
        const employees = await collection.find().toArray();
        console.log("All Employees")
        console.log(employees);
        //update
        await collection.updateOne(
            {name:"kunal kushwaha"},
            {$set:{salary:200000}}
        );
        
        //show updated record
        const updatedEmployee = await collection.findOne({
            name:"kunal kushwaha"
        });
        console.log("\nUpdated Employee\n",updatedEmployee);
        // delete record
        console.log("\ndeleting all records\n");
        await collection.deleteMany({nmae:"Priya"},{name:"kunal kushwaha"},{name:"rahul"});
        
        console.log("data in collection")
        const collectiondata = await collection.findOne();
        console.log(collectiondata)

    }
    catch(err){
        console.log("Error :",err);
        }
    finally{
        await client.close()
    
    }
}
main()