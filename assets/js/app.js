const cl=console.log;


function snackBar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 2000,
    });
}
//API call :: ASYNC :: Non-Blocking is Nature 
function hrcall(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{

            let success = Math.random() >= .2;
            if(success){
                let data=`candidate is shortlisted for 1st round.`;
                resolve(data)
            }else{
                let err=`looking for a candidate.`;
                reject(err)
            }

        },900)
    })
}

//API call :: ASYNC :: Non-Blocking in Nature 
function firstround(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success=Math.random() >=.2;
            if(success){
                let data=`candidate is shortlisted for 2st round.`;
                resolve(data)
            }else{
                let err=`candidate is very poor ion basics`;
                reject(err)
            }
        },800)
    })

}

function secoundround(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success=Math.random() >=.2;
            if(success){
                let data=`candidate is shortlisted for 3rd round.`;
                resolve(data)
            }else{
                let err=`candidate is not able to write code`;
                reject(err)
            }
        },600)
    })
}


function thirdround(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random() >= 0.1;
            if(success){
                let data=`candidate is selected for given profile`;
                resolve(data)
            }else{
                let err=`candidate is not able to explain`;
                reject(err)
            }

        },500)
    })
}


async function oninit(){
    try {
        let res = await hrcall();
        cl(res)
        let res1=await firstround();
        cl(res1)
        let res2=await secoundround();
        cl(res2)
        let res3=await thirdround();
        cl(res3)
        snackBar(res3,"success")
    } catch (err) {
        snackBar( err, "error");

    }


}


oninit();