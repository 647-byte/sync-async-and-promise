const fs = require('node:fs');
const fs2 = require('node:fs/promises');
const Employee = require("./Employee");

let e1 = new Employee(123, "david", 10200);
let e2 = new Employee(234, "yoel", 9400);
let e3 = new Employee(345, "chaim", 13500);

const content = (e) => `id: ${e.id}\nname: ${e.name}\nsalary: ${e.salary}\n`;

fs.appendFileSync(`employees-data/${e1.name}.txt`, content(e1));
fs.appendFile(`employees-data/${e2.name}.txt`, content(e2), (err) => {
    if (err)
        console.log("the action is failed.");
    else {
        console.log("the action successfuly finished.");
        fs.appendFile(`employees-data/${e2.name}.txt`, "appreciate: 2\n", (err2) => {
            if (err2)
                console.log("the action is failed.");
            else {
                console.log("the action successfuly finished.");
            }
        })
    }
})
fs2.appendFile(`employees-data/${e3.name}.txt`, content(e3))
    .then(() => console.log("the action successfuly finished."))
    .catch((err) => console.log("the action is failed.", err))
fs2.readdir("employees-data")
    .then((files) => console.log(files))
    .catch((err) => console.log("the action is failed,", err))