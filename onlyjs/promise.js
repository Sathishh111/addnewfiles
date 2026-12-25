const { promiseHooks } = require("node:v8");


// creating Promise
const myPromise = new Promise((resolve,reject)=>{

    let success = true;

    if(success){

        resolve("sucessfully resolved");
        //console.log ("success");


    }
    else{
        reject("sucessfully rejected");

    }
}
)

// Promise with Then

    .then((result)=>{

        console.log(result);
    })

// Promise with catch

.catch((error=>{

    console.log(error);


}))
// Promise with finally.
.finally(()=>{

    console.log("program finished");

})








