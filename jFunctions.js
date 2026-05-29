
function multiply(a, b, c) {
    if (a === b || a === c || b === c) {
        return "Error: numbers must NOT be the same";
    }
    return a * b * c;
}

const convertToSeconds = function(minutes) {
    return minutes * 60;
};

function fahrenheitToCelsius(temp) {
    return (temp - 32) * (5 / 9);
}

function reverseString(str) {
    return str.split("").reverse().join("");
}

function countVowels(str) {
    let vowels = "aeiouAEIOU";
    let count = 0;

    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }

    return count;
}

function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

//we were instructed  not to include any console.log in the code but this right here is where I tested if everything is functional 
//console.log(multiply(2, 3, 4));
//console.log(convertToSeconds(5));
//console.log(fahrenheitToCelsius(100));
//console.log(reverseString("hello"));
//console.log(countVowels("Javascript"));
//console.log(isPrime(7));
//console.log(isPrime(10));