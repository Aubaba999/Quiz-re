/* assign interface/type to the function definition properly */
const q1 = (m:number, n:number) => {
  let sum1 =0;
  let sum2 =0;
  for( let i=1; i<m; i++ ) {
        if( (i%2) == 0 ) {
          sum1 +=i ;
        }
        else 
        sum1= sum1+0;
        
    }
  


for( let i=10; i<n; i++){
    if( (i%2) == 0 ) {
          sum2 +=i ;
        }
    else sum2= sum2+0;
  }
  return sum1+sum2;
}


//test cases
console.log(q1(1, 5));
console.log(q1(10, 20));

export default q1;
