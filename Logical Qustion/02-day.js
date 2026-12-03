// fined uniq and repetitive 

const num = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 7, 8, 9]

const findValue = () => {
  let count = {}
  let uniqueVal = []
  let repetitive = []

  for (let n of num) {
    if (count[n]) {
      count[n] += 1
    } else {
      count[n] = 1

    }
  }

  for(let key in count){
    if(count[key] ===1){
      uniqueVal.push(Number(key))
    }else{
      repetitive.push(Number(key))

    }
  }

  console.log("count :", count)
  console.log("uniqueVal :",uniqueVal)
  console.log("repetitive :",repetitive)
}

findValue(num)