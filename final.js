// problem one solution
// Problem - 01  Divide the Asset 


var area = 15;

if(area> 0 && area <= 1000000000){
    var perbrother = area/2;
    console.log(perbrother);
}else{
        console.log("value must be in range 0 to 10^9");

}


// problem two solution
// Problem - 02  Cycle or  Laptop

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



// problem three 
// Problem 03 - Medicine Planner 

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

// problem four solution
// Problem 04 - Delete / Store 

var fileName = "#pdfData.jpg";

if (
  fileName.startsWith("#") ||
  fileName.endsWith(".pdf") ||
  fileName.endsWith(".docx")
) {
  console.log("Store");
} else {
  console.log("Delete");
}



// problem five solution
// Problem 05 - PH Email Generator

var student= { name: "monu" , roll: 99,department: "eee"  };


var email = student.name+student.roll+"."+student.department+"@ph.ac.bd";

console.log(email);



// problem six solution (Challenge Problem)

var experience = 30;
var startingSalary = 45000;

if(startingSalary > 0 && startingSalary <= 1000000 && experience > 0 && experience <= 50) {

    var presentSalary = startingSalary * Math.pow(1.05, experience);
    presentSalary = presentSalary.toFixed(2);
    console.log(presentSalary); 
}else {
    console.log("startingSalary (0 < number <= 1000000) and experience (0 < number <= 50) are required");
}
