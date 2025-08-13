/* define interface for Monster objects */
interface Monster {
    name: string;
    power: number;
}

/* assign interface/type to the function definition properly */
const q3 = (mons: Monster[]):Monster[] => {
  
  const x =(input1.power[0]+input1.power[1]+input1.power[2])/3;

  const avgmonster= input1.filter((name) =>name.power>x)
  console.log(avgmonster)

};

//test cases
const input1 = [
  { name: "Zombie", power: 10 },
  { name: "Slime", power: 2 },
  { name: "Dragon", power: 15 },
];

console.log(q3(input1));

export default q3;
