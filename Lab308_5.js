// ALAB 308.5.1: 
// Creating Reusable Functions

// Pt1
// With that in mind, write functions that accomplish the following:
const numArray = [47,4,86,68,71];
console.log(sumArray(numArray))
// Take an array of numbers and return the sum.
function sumArray(numbers){

let total = 0;

for (let i = 0; i < numbers.length; i++){
    total += numbers[i];
}
return total;
}
// console.log("sumArray:", sumArray([1, 2, 3, 4]));



// Take an array of numbers and return the average.
function averageAr(arr) {
    let sum = sumArray(arr);
    return sum / arr.length;
}
console.log(averageAr(numArray))
// function avgArray(numbers)


// Take an array of strings and return the longest string.
function stringsLongerThanGivenN(arr, n) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].length > n) {
            result.push(arr[i]);
        }
    }
    return result;
}
console.log(stringsLongerThanGivenN(['say', 'hello', 'in', 'the', 'morning'], 3));
// function strArray(numbers)
// Take an array of strings, and a number and return an array of the strings
// that are longer than the given number. 

// For example, stringsLongerThan(['say', 'hello', 'in', 'the', 'morning'], 3); 
// would return ["hello", "morning"].

// Take a number, n, and print every number between 1 and n without using loops. 
// Use recursion.





console.log("**************PART2************************")
// Part 2: Thinking Methodically

// When functions are built into objects, like Arrays, they are referred 
// to as “methods” of those objects. Many methods, including Array methods, 
// require “callback functions” to determine their behavior.

// For the tasks below, use the following data to test your work:

const people = 
[{ id: "42", name: "Bruce", occupation: "Knight", age: "41" },
 { id: "48", name: "Barry", occupation: "Runner", age: "25" },
 { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
 { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
 { id: "7", name: "Bilbo", occupation: "None", age: "111" }]

// Use callback functions alongside Array methods to accomplish the following:

// Sort the array by age.
const sortedByAge = [...people].sort(function (a,b) {

    return Number(a.age) - Number(b.age);
});

console.log("sortedByAge:")
console.table(sortedByAge);
console.log(sortedByAge);


// Filter the array to remove entries with an age greater than 50.
const age50AndUnder = people.filter(function (person){
    return Number(person.age) <= 50;
})
console.log("*************age50AndUnder:**********");
console.table(age50AndUnder);
console.log(age50AndUnder);



// Map the array to change the “occupation” key to “job” and increment every age by 1.
const updatedPeople = people.map(function (person) {
    return {
        id: person.id,
        name: person.name,
        job: person.occupation, //rename occupation
        age: Number(person.age) + 1 //plus 1 age
    };
});
console.log("*************updatedPeople**********");
console.table(updatedPeople);
console.log(updatedPeople);





// Use the reduce method to calculate the sum of the ages.
const totalAge = people.reduce(function (sum, person) {
    return sum + Number(person.age);
}, 0);

console.log("totalAge:", totalAge);

// Then use the result to calculate the average age.

const averageAge = totalAge / people.length;
console.log("averageAge:", averageAge);


// Part 3: Thinking Critically

// It is important to remember that when working with objects in JavaScript, 
// we can either pass those objects into functions by value or by reference. 
// This important distinction changes the way that functions behave, 
// and can have large impacts on the way a program executes.

// For this section, develop functions that accomplish the following:

// Take an object and increment its age field.
function incrementAge(obj) {
// if age doesnt exist start at 0
if (obj.age === undefined) {
    obj.age = 0;
}
// increment 
obj.age += 1;
}
// Take an object, make a copy, and increment the age field of the copy. Return the copy.

// For each of the functions above, if the object does not yet contain an age field, create one and set it to 0. Also, add (or modify, as appropriate) an updated_at field that stores a Date object with the current time.

// Thought experiment: since the Date object is an object, what would happen if we modified it in the copy of the object created in the second function using setTime() or another method? How could we circumvent potentially undesired behavior?




// Part 4: Thinking Practically

// Practical application of these concepts varies greatly in industry, but the core foundations are the same: functions handle repeated, specialized tasks, and methods are functions attached to specific types of objects.

// The Skills-Based Assessment (SBA) for this module will have you work on a real-world example that employs all of the tools you have learned thus far. To prepare for it, revisit your previous work as described below.





// Part 5: Thinking Back



// Once you have completed the tasks outlined above, take any extra time you may have to revisit your previous JavaScript assignments. 

// How many of the scripts could be turned into functions?

// What would the parameters look like? What kind of returns should they have?

// Could you package your code into even smaller blocks, creating helper functions?

// What else could be changed to optimize the code, knowing what you now know?

// Explore, experiment, and experience the magic of reusable code!