// Basic Console Usage
// 1. Create two variables: one storing your full name and another storing your favorite hobby. Print:
// "My name is and ".
const question1 = () => {
    let name = prompt("Enter your full name:");
    let hobby = prompt("Enter your hobby:");
    console.log(`My name is ${name} and My hobby is ${hobby}`);
};


// 2. Perform the arithmetic calculation 45 * 2 - 10 and print the result.
const question2 = () => {
    console.log(45 * 2 - 10);
}


// 3. Retrieve and print the current year using JavaScript’s Date object.
const question3 = () => {
    let date = new Date().getFullYear();
    console.log(date);
}

// 4. Store your first name and last name separately and print your full name.
const question4 = () => {
    let firstname = prompt("Enter your first name:");
    let lastname = prompt("Enter your last name:");
    console.log(`${firstname} ${lastname}`);
}

// 5. Create a variable, print it, update it, and print again.
const question5 = () => {
    var p = "hello";
    console.log(p);
    p = "world";
    console.log(p);
}

// 6. Print a custom error message using console.error().
const question6 = () => {
    console.error(`Virus attack`);
}

// 7. Store a number and print its square.
const question7 = () => {
    let num = 5;
    console.log(Math.pow(num, 2));
}

// 8. Create a boolean variable and print it.

const question8 = () => {
    let boolean = true;
    console.log(boolean);
}

// 9. Store your age and print whether it is greater than 18.
const question9 = () => {
    let age = prompt("Enter your age:");
    console.log(age > 18);
}

// 10. Divide 100 by 0 and print the result.
const question10 = () => {
    console.log(100 / 0);
}


// Variables & Data Types

// 11. Create a variable using let and print it.
const question11 = () => {
    let a = 12;
    console.log(a);
}

// 12. Declare a constant PI = 3.14 and print it.
const question12 = () => {
    const PI = 3.14;
    console.log(PI);
}

// 13. Create a variable, update it, and print again.
const question13 = () => {
    let a = 8;
    console.log(a);
    a = 7;
    console.log(a);
}

// 14. Print typeof null.
const question14 = () => {
    console.log(typeof null);
}

// 15. Store "25" in a variable and print its type.
const question15 = () => {
    let s = "25";
    console.log(typeof s);
}

// 16. Create a boolean and print its type.
const question16 = () => {
    let bool = true;
    console.log(typeof bool);
}

// 17. Create a string, number, and boolean. Print all together.
const question17 = () => {
    let a = "hello";
    let b = 7;
    let c = false;
    console.log(a, b, c);
}

// 18. Declare a variable without value and print its type.
const question18 = () => {
    var a =
        console.log(typeof a);
}

// 19. Create a variable with undefined and print its type.
const question19 = () => {
    let a = undefined;
    console.log(typeof a);
}

// 20. Create an array using const.
// - Print it
// - Try reassigning (observe error)
// - Push a new value and print updated array.
const question20 = () => {
    const arr = [2, 4, 6];
    console.log(arr);
    // arr=[1,2,3];
    // console.log(arr);
    arr.push(8);
    console.log(arr);
}


// Loops

// 21. Print numbers from 1 to 50 using for.
const question21 = () => {
    for (let i = 1; i <= 50; i++) {
        console.log(i);
    }
}

// 22. Using while, calculate sum from 1 to 10.
const question22 = () => {
    let i = 1;
    let sum = 0;
    while (i <= 10) {
        sum += i;
        i++
    }
    console.log(sum);
}

// 23. Use for...of to print each character of "JavaScript".
const question23 = () => {
    let str = "javaScript";
    for (const ch of str) {
        console.log(ch);
    }
}

// 24. Print odd numbers from 1–20 using continue.
const question24 = () => {
    for (let i = 1; i <= 20; i++) {
        if (i % 2 == 0) {
            continue;
        }
        console.log(i);
    }
}

// 25. Use do...while to print 5 to 1.
const question25 = () => {
    let i = 5;
    do {
        console.log(i)
        i--
    } while (i >= 1);
}

// 26. Calculate factorial of 5.
const question26 = () => {
    let fact = 1;
    for (let i = 1; i <= 5; i++) {
        fact *= i;
    }
    console.log(fact);
}

// 29. Print numbers from 1–100 divisible by 5 using while.
const question29 = () => {
    let i = 1;
    while (i <= 100) {
        if (i % 5 == 0) {
            console.log(i);
        }
        i++;
    }
}

// 30. Create object {name, age} and print keys using for...in.
const question30 = () => {
    let obj = {
        name: "Dishant",
        age: 23
    };
    for (const key in obj) {
        console.log(key)
    }
}

// If–Else Conditionals

// 31. Store a number and check positive or negative.
const question31 = () => {
    let num = -5;
    if (num >= 0) {
        console.log("positive");
    } else {
        console.log("negative");
    }
}

// 32. Print Adult if age ≥18 else Minor.
const question32 = () => {
    let age = 19;
    if (age >= 18) console.log("Adult");
    else console.log("Minor");
}

// 33. Check even or odd.
const question33 = () => {
    let n = 4;
    if (n % 2 === 0) console.log("even");
    else console.log("odd");
}

// 34. Find greater between two numbers.
const question34 = () => {
    let a = 7;
    let b = 17;
    if (a > b) console.log("a is greater");
    else if (b > a) console.log("b is greater");
    else console.log("both are equal");
}

// 35. Score grading:
// ≥90 Excellent
// ≥70 Good
// Else Needs Improvement
const question35 = () => {
    let score = 85;
    if (score >= 90) {
        console.log("Excellent");
    } else if (score >= 70) {
        console.log("Good");
    } else {
        console.log("Needs Improvement");
    }
}

// 36. Check leap year.
const question36 = () => {
    let year = 2024;
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        console.log("leap year");
    } else {
        console.log("not a leap year");
    }
}

// 37. Check vowel or consonant.
const question37 = () => {
    let c = 'k';
    let ch = c.toLowerCase();
    if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
        console.log("vowel");
    } else {
        console.log("consonant");
    }
}

// 38. Find largest of three numbers.
const question38 = () => {
    let a = 7;
    let b = 17;
    let c = 5;
    if (a >= b && a >= c) {
        console.log("a is largest");
    } else if (b >= a && b >= c) {
        console.log("b is largest");
    } else {
        console.log("c is largest");
    }
}

// 39. Password validation (admin123).
const question39 = () => {
    let password = "admin123";
    if (password === "admin123") {
        console.log("Access granted");
    } else {
        console.log("Access denied");
    }
}

// 40. Check divisibility by 3 and 5.
const question40 = () => {
    let num = 17;
    if (num % 3 === 0 && num % 5 === 0) {
        console.log("Divisible by both 3 and 5");
    } else {
        console.log("Not divisible by both 3 and 5");
    }
}

// More Loop Basics

// 41. Sum from 1 to 100.
const question41 = () => {
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        sum += i;
    }
    console.log(sum);
}

// 42. Print table of 5.
const question42 = () => {
    for (let i = 1; i <= 10; i++) {
        console.log(`5 * ${i} = ${i * 5}`);
    }
}

// 43. Count even numbers between 1–50.
const question43 = () => {
    let count = 0;
    for (let i = 1; i <= 50; i++) {
        if (i % 2 === 0) {
            count += 1;
        }
    }
    console.log(count)
}

// 44. Print 10 to 1.
const question44 = () => {
    for (let i = 10; i >= 1; i--) {
        console.log(i);
    }
}

// 45. Sum of even numbers from 1–20.
const question45 = () => {
    let sum = 0;
    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }
    console.log(sum);
}

// 46. Print squares from 1–10.
const question46 = () => {
    for (let i = 1; i <= 10; i++) {
        console.log(i ** 2);
    }
}

// 47. Count characters in "JavaScript".
const question47 = () => {
    let str = "JavaScript";
    let count = 0;
    for (let i = 1; i <= str.length; i++) {
        count += 1;
    }
    console.log(count);
}

// 48. Find largest in [3,7,2,9,5].
const question48 = () => {
    let arr = [3, 7, 2, 9, 14];
    let largest = arr[0];
    for (let i = 0; i <= arr.length - 1; i++) {
        if (largest < arr[i]) {
            largest = arr[i];
        }
    }
    console.log(largest);
}

// 49. Print pattern:
// *
// **
// ***
// ****
// *****
const question49 = () => {
    let n = 5;
    for (let i = 1; i <= n; i++) {
        let row = "";
        for (let j = 1; j <= i; j++) {
            row += "*";
        }
        console.log(row);
    }
}

// 50. Find sum of array:
// [10, 20, 30, 40]
const question50 = () => {
    let arr = [10, 20, 30, 40];
    let sum=0;
    for (let i = 0; i <= arr.length - 1; i++) {
        sum+=arr[i];
    }
    console.log(sum);
}




