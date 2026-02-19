function GreatestCommonDivisor(a, b) {
  
  a = Math.abs(a);
  b = Math.abs(b);

  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

console.log(GreatestCommonDivisor(45,89,34)); 



function HighestCommonMultipl(a,b){
    b= Math.abs(b);
    a= math.abs(a);

    while(y !== 0){
        let temp =a;
        a = b%a;
        b = temp;
    }
    return b;
}
console.log(HighestCommonMultipl(30,45,78,26));
