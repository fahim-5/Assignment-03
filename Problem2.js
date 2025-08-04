var money=56666;

if(money >0 && money <= 1000000000){
    if(money >= 25000){
        console.log("Laptop");
    }else if (money >= 10000){
        console.log("Cycle");
    }else{
        console.log("Chocolate");
    }
}else{
    console.log("value must be in range 0 to 10^9");
}