
function computer(days) {
    let vi=1;
    let rec=0;

    for(let day=1; day<=days; day++){
        vi=vi*2;
    }
    if(days % 3==0){
        let recovery=vi*0.20;

        vi=vi-recovery;
        rec=recovery+recovery;
    }


console.log("req : "+Math.floor(vi));
console.log("req : "+Math.floor(rec));
}
computer(600)



