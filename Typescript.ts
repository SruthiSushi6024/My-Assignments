// TASK 1 - ANY

let value: any = "Testleaf";
console.log(value);

value = 100;
console.log(value);

value = true;
console.log(value);

value = 50;
console.log(value + 25);


// TASK 2 - UNKNOWN

let data: unknown = "Playwright";

if (typeof data === "string") {
    console.log(data.toUpperCase());
}

data = 100;

if (typeof data === "number") {
    console.log(data + 50);
}

data = true;

if (typeof data === "boolean") {
    console.log(data);
}


// TASK 3 - TUPLES

// Tuple containing name and age
let person: [string, number] = ["Sruthi", 25];

console.log(person[0]);
console.log(person[1]);


// Tuple containing string, number and boolean
let user: [string, number, boolean] = ["Sruthi", 25, true];

console.log(user[0]);
console.log(user[1]);
console.log(user[2]);


// Employee tuple
let employee: [number, string, string] = [101, "Anbu", "Testing"];

console.log(employee[0]);
console.log(employee[1]);
console.log(employee[2]);


// Tuple destructuring
let employeeDetails: [number, string, string] = [102, "Priya", "QA"];

let [id, employeeName, department] = employeeDetails;

console.log(id);
console.log(employeeName);
console.log(department);


// Tuple example with test result
let testResult: [string, boolean, number] = ["Login Test", true, 5];

console.log(testResult[0]);
console.log(testResult[1]);
console.log(testResult[2]);


// Tuple vs normal array
let marks: number[] = [90, 85, 95];

console.log(marks);

let student: [string, number] = ["John", 90];

console.log(student);


// PRACTICAL USE CASES

// Any
let dynamicValue: any = "Hello";
dynamicValue = 200;
console.log(dynamicValue);


// Unknown
let apiResponse: unknown = "Success";

if (typeof apiResponse === "string") {
    console.log(apiResponse.toUpperCase());
}


// Tuple
let testCase: [number, string, boolean] = [1, "Login Test", true];

console.log(testCase[0]);
console.log(testCase[1]);
console.log(testCase[2]);

