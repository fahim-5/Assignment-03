var lastDay = 15 ;

if(lastDay > 3 && lastDay <= 30){
    for(i=1; i <= lastDay; i++){
        if(i%3==0){
            console.log("medicine");
        }else{
            console.log("rest");
        }
    }
} else {
    console.log("value must be in range 3 to 30");
}