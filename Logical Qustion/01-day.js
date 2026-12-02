
// sum using function

function sum(a,b){
    const sum= a+b

    console.log("sum of (a,b) :", sum)
}

sum(15,5)

// sum using loop

const number=[1, 10,20,30,40,50]

let result=0

for (let i=0; i<number.length; i++){
    result +=number[i]
}

console.log("sum :", result)


// revers string using inbuilt functionality

let name="ankit shiyal"

let ARRAY = name.split("")
console.log("revers :", ARRAY)

let reversed= ARRAY.reverse()
console.log("array :", reversed)

let reverseName=reversed.join("")
console.log("reverse name :", reverseName)


// revers string using inbuilt loop

let student = "prince"

let reverseStudent=""

for(let i=student.length-1; i>=0; i--){
    reverseStudent +=student[i]
}

console.log("reverse student :", reverseStudent)