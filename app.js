// codewars.com
// How good are you really? 8kyu

// takrorlash operatorlari
// forEach, forOf, for

let arr = [1, 2, 3, 4, 23]
let result = 0; // 1, 3, 6
for(key of arr) {
    // console.log(key);
    result = result + key
}
console.log(result);

let avg_point = result / arr.length
console.log(avg_point);

let my_point = 60;
// agar mening bahoyim guruhning o'rtacha bahosidan baland bo'lsa, true
// yo'qsa false

if(my_point < avg_point || my_point == avg_point){
    console.log(false);
} else {
    console.log(true);
}






