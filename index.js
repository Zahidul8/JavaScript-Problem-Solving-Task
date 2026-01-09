// Problem 1: Reverse a String
function reversedString(str) {

    const reversedStr = str.split('').reverse().join('');
    return reversedStr;
}

// console.log(reversedString('hello'));





// Problem 2: Count Vowels in a String
function countVowel(str) {
    const vowel = ['a', 'e', 'i', 'o', 'u'];
    const lowerCaseString = str.toLowerCase();

    let foundVowel = 0;
    for (let char of lowerCaseString) {
        if (vowel.includes(char)) {
            foundVowel++;

        }

    }

    return foundVowel;

}
// console.log(countVowel('programming'));





// Problem 3: Check for Palindrome
function isPalindrome(str) {
    const string = str.toLowerCase();
    const reversedString = string.split('').reverse().join('');
    if (string === reversedString) {
        return true

    }
    return false


}

// console.log(isPalindrome("madam"));
// console.log(isPalindrome("hello"));






// Problem 4: Find the Maximum Number
function maxNumber(arr) {

    const max = Math.max(...arr);
    return max;

}
// console.log(maxNumber([5, 1, 9, 3]));






// Problem 5: Remove Duplicates from an Array
function removeDublicates(arr) {

    const array = arr;
    const removeDub = [];

    for (let value of array) {
        if (!removeDub.includes(value)) {
            removeDub.push(value);
        }
    }
    return removeDub;


}

// console.log(removeDublicates( [1, 2, 2, 3, 4, 4]));






// Problem 6: Sum of All Numbers in an Array
function sumOfNumbers(arr) {
    const array = arr;
    let sum = 0;


    for (let value of array) {
        sum += value;
    }
    return sum;

}

// console.log(sumOfNumbers([1,2,3,4]));






// Problem 7: Find Even Numbers in an Array
function findEvenNumber(arr) {
    const array = arr;
    const evenNum = [];

    for (let value of array) {
        if (value % 2 === 0) {
            evenNum.push(value);
        }
    }

    return evenNum;
}

// console.log(findEvenNumber([1, 2, 3, 4, 5, 6]));




// Problem 8: Capitalize First Letter of Each Word

function capLetters (str) {
    const string = str.toLowerCase();
    const words = str.split(' ');

    const capitalizedWords = words.map(word => {
        if (word.length === 0) return '';
        return word[0].toUpperCase() + word.slice(1);
    })

    return capitalizedWords.join(' ');

}

// console.log(capLetters('hello world'));




// Problem 9: Find the Factorial of a Number
function findFactorial (num) {
    
    const number = num;
    let factorial = 1;
    
    for (let i = 1; i <= number; i++) {

        factorial *= i;
        
    }

    return factorial;

}

// console.log(findFactorial(5));






// Problem 10: PingPong Challenge
function handlePingPong () {

    let num = 20;
    const result = [];
    for (let i = 1; i <= num; i++) {

         if ((i % 3 === 0) && (i % 5 === 0)) {
            result.push('PingPong');
        }
       else if ((i % 3 === 0)) {
            result.push('Ping');
        }
         else if ((i % 5 === 0)) {
            result.push('Pong');
        }
        
        else {
            result.push(i);
        }
    }

    return result.join(',');

}

// console.log(handlePingPong());
