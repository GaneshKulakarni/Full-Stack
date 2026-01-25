async function getData(){
    return new Promise((resolve,reject)=>{
        setTimeout (() => {
            resolve(455)
          
        },2000)
        
    })
}
async  function main(){
    console.log("Loading Module")
    console.log("Do something else")
    console.log("Load Data")
    let data =  await getData()
    console.log(data)
    console.log("process data")
}
main()