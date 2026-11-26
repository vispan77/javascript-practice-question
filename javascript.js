//reverse string
function reverseString(str){
    let reverse = "";

    for(let i = str.length - 1; i >= 0 ; i--){
        reverse = reverse + str[i];
    }

    return reverse;
}

console.log(reverseString("Vishal"))

//check the palindrome
function palindrome(str){
    let reverse = "";

    for(let i = str.length - 1; i >= 0 ; i--){
        reverse = reverse + str[i];
    }

    if(reverse == str){
        console.log(`${str} is palindrome`)
    }else{
        console.log(`${str} is not palindrome`)
    }
}
palindrome("madam");


//count vowel
function countVowel(str){
    let vowels = "aeiou";
    let count = 0;

    for(let i = 0; i <= str.length - 1; i++){
        if(vowels.includes(str.charAt(i))){
            count++;
        }
        
    }

    return count;
}

console.log(countVowel("Mohan"));


//Count occurrences of each character
function countCharacters(str) {
    let frequency = {};

    for (let i = 0; i <= str.length - 1; i++) {
        let char = str.charAt(i);

        if (frequency[char]) {
            frequency[char]++;
        } else {
            frequency[char] = 1;
        }
    }

    return frequency;
}

console.log(countCharacters("hello"));

// { h: 1, e: 1, l: 2, o: 1 }



Find the first non-repeating character
function firstNonRepeating(str) {
    let frequency = {};

    // Count characters
    for (let i = 0; i < str.length; i++) {
        let char = str[i];

        if (frequency[char]) {
            frequency[char]++;
        } else {
            frequency[char] = 1;
        }
    }

    // Find first character with count 1
    for (let i = 0; i < str.length; i++) {
        if (frequency[str[i]] === 1) {
            return str[i];
        }
    }

    return null;
}

console.log(firstNonRepeating("aabbcdde"));
// c






Remove duplicate characters from a string
function removeDuplicates(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (!result.includes(str[i])) {
            result = result + str[i]
        }
    }

    return result;
}

console.log(removeDuplicates("vviisshhall"));
//vishal


Capitalize the first letter of every word
function capitalizeWords(str){
    let words = str.split(" ");

    for(let i = 0; i <= words.length - 1; i++){
        words[i] = words[i][0].toUpperCase() + words[i].slice(1)
    }

    return words.join(" ")
}

console.log(capitalizeWords("hello world javascript"));
//Hello World Javascript






// Find the longest word in a sentence
function longestWord(sentence) {
    let longest = "";
    let current = "";

    for (let i = 0; i <= sentence.length; i++) {

        if (sentence[i] === " " || i === sentence.length) {

            if (current.length > longest.length) {
                longest = current;
            }

            current = "";

        } else {
            current = current + sentence[i];
        }
    }

    return longest;
}

console.log(longestWord("I am learning javascript"));
// javascript




//anagram
function anagram(str1, str2){
    let frequency = {};

    for(let i = 0; i <= str1.length - 1; i++){
        let char = str1[i];

        if(frequency[char]){
            frequency[char]++
        }else{
            frequency[char] = 1
        }
    }

    for(let i = 0; i <= str2.length - 1; i++){
        let char = str2[i];

        if(!frequency[char]){
            return false
        }

        frequency[char]--
    }

    return true;
};

console.log(anagram("listen", "silent"));





//cout the words from the string
function countWords(str){
    let arr = str.split(" ");
    return arr.length;
}

function countWords(str){
    let count = 0;
    let inWords = false

    for(let i = 0; i <= str.length - 1; i++){
        

        if(str[i] !== " " && !inWords){
            count++;
            inWords = true
        }

        if(str[i] === " "){
            inWords = false
        }
    }

    return count
}

console.log(countWords("I am learning JavaScript Vishal"));
// countWords("I am learning JavaScript Vishal")


console.log(countWords("I am learning JavaScript Vishal"));
//5







////////////////////////////////////////////////////////////////
function largest(arr){
    let largest  = arr[0];
    for(let i = 0; i <= arr.length; i++){
        if(arr[i] > largest){
            largest = arr[i]
        }
    }

    return largest
};

console.log(largest([1, 2, 3, 4, 5, 50, 100]))






//second largest
function secondLargest(arr){
    let largest = arr[0];
    let second = 0;

    for(let i = 0; i <= arr.length; i++){
        if(arr[i] > largest){
            second = largest;
            largest = arr[i]
        }else if(arr[i] > second && arr[i] !== largest){
            second = arr[i]
        }
    }

    return second;
}

console.log(secondLargest([10, 5, 20, 8, 15, 25]));






//Remove duplicates from an array
function removeDuplicates(arr){
    let result = [];
    for(let i = 0; i <= arr.length - 1; i++){
        if(!result.includes(arr[i])){
            result.push(arr[i])
        }
    }

    return result
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5, 5, 5, 6]));




function findDuplicates(arr) {
    let duplicates = [];

    for (let i = 0; i <= arr.length - 1; i++) {
        let isPresent = false; // 1. Reset to false for every new number

        for (let j = i + 1; j <= arr.length - 1; j++) {
            if (arr[i] === arr[j]) {
                isPresent = true;
                break;
            }
        }

        // 2. Moved INSIDE the outer loop
        // 3. Changed to check if it IS present, and avoiding double-pushing
        if (isPresent && !duplicates.includes(arr[i])) { 
            duplicates.push(arr[i]);
        }
    }

    return duplicates;
}

console.log(findDuplicates([1, 2, 3, 2, 4, 5, 3, 4]))



//find the missing 
function missingNumber(arr){
    let n = arr.length + 1;

    let expectedSum = 0;
    let actualSum = 0;

    for(let i = 1; i <= n; i++){
        expectedSum = expectedSum + i
    }

    for(let i = 0; i <= arr.length - 1; i++){
        actualSum = actualSum + arr[i]
    }

    let missing = expectedSum - actualSum;

    return missing
}

console.log(missingNumber([1, 2, 3, 5]));
//4




//odd or even
const oddEven = (arr) => {
    let even = [];
    let odd = [];
    
    for(let i = 0; i <= arr.length - 1; i++){
        if(arr[i] % 2 == 0){
            even.push(arr[i])
        }else{
            odd.push(arr[i])
        }
    }

    return {
        even: even,
        odd: odd
    }
}

console.log(oddEven([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))





























