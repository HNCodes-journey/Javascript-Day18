//Count repeated words
let word = "Programing"
let count = 0;
for(const ch of word){
    if(ch==='g'){
        count++;
    }
}
console.log(`Total g: ${count}`);

//Print stars pattern
for(let i = 5; i>=1; i--){
    let stars = "";
    for(let j=1; j<=i ; j++){
        stars += "*";
    }
    console.log(stars);
}

// Factorial of 5
const num = 5;
let result = 1;
for(let i = 1 ; i<=num ; i++){
    result *= i;
}
console.log(result);

//Factorial of 4
const number = 4;
let answer = 1;
for(let i = 1 ; i<=number ; i++){
    answer *= i;
}
console.log(answer);
