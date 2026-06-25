let age = 20;
var course = "BBIT";
const university = "Strathmore";

//redeclare
//age = 40;
//course = "BCOM";
// university = "Daystar"; // This will cause an error because const cannot be reassigned


/** 
*
* @param {int} height 
 * @param {int} width 
 * @returns {int} area
 */
function calculateArea(height, width) {
    if (height == null)
        console.log("Height is missing")
    else if (width == null) {
        console.log("Width is missing")
    } else {
        let area = height * width;
        return area;
    }

    //console.log("function CalculateArea ");
    //alert("Function called/executed");
}
//execution-called
console.log(calculateArea(5, 10))
console.log(calculateArea(5))
console.log(calculateArea())

const add = function (number_1, number_2) {
    return number_1 + number_2;
}
console.log(add(4, 2))
const multiply = (x, y) => { return x * y }
console.log(multiply(4, 2))


/**Javascript arrays (stores related data) */
const scores = [45, 56, 67, 67, 78];
//access 78
console.log(scores[4]);
//access 67
console.log(scores[2]);
//access 45
console.log(scores[0]);
//access 56
console.log(scores[1]);

let students_name = ["omondi", "wafula", "kiprotich", "nyambane", "toipan"];

//print out kiprotich on the console window
console.log(students_name[2])

let governors = [
    [47, "Johnson Sakaja"],
    [1, "Abdullswamad Sherrif"],
    [21, "Irungu Kang'ata"]
];

//the governor of county number one is Abdullswamad Sherrif
console.log("The governor of county number ", governors[1][0], " is ", governors[1][1]);

let doubled = scores.map(x => x * 2);//multiply each score by 2
console.log(doubled);

//properties
//the class has j students
console.log("The classs has ", students_name.length, " students");
console.log("Kenya has ", governors.length, " governors");

//for in
for (let index in scores) {
    console.log(scores[index]);
}

//for of
for (let score of scores) {
    console.log(score);
}

//for each
scores.forEach(function (score) {
    console.log("score: ", score);
});

const student = {
    name: "Alice",
    age: 20,
    passed: true,
    grade: "A",
    "admission number": 221124,
    course: "BBIT",
    group: "2A",
    attendance: 20,
    addAttendance: function () {
        this.attendance += 1;
    }
};
//accessing items
console.log("My name is ", student.name, " from ", student["admission number"], " univeristy");

//a method in the object 
student.addAttendance();
console.log(student.attendance);

let bbit_2b = [
    { adm: 216298, name: "Angel" },
    { adm: 345678, name: "Joy" },
    { adm: 222204, name: "Anisa" },
    { adm: 220678, name: "Neema" }
];

//print out the names of all students in bbit 2b using a loop
bbit_2b.forEach(function (student) {
    console.log("Student: ", student.name);
});

//getting the keys of an objects as an array
console.log(Object.keys(student));

//getting the values of an object as an array
console.log(Object.values(student));

//getting both keys and values of an object as an array
console.log(Object.entries(student));



//DOM - Document Object Model
console.log(document);

const heading = document.querySelector("#mainHeading");
console.log(heading);

/*const previewImage = document.querySelector("img");
console.log(previewImage);*/

const aboutSection = document.getElementById("about");
console.log(aboutSection);

const allSections = document.querySelectorAll("section");
console.log(allSections);

const allNavLinks = document.querySelectorAll("nav a");
console.log(allNavLinks);

let aboutParagraph = document.querySelector("#about p");

//change the text
aboutParagraph.textContent = "This text was changed!";
aboutParagraph.style.color = "red";


//setting/setter - updating the page from js
const previewImage = document.querySelector("img");
console.log(previewImage);
//vai the DOM 
previewImage.setAttribute("title", "New Title of Image");
previewImage.setAttribute("alt", "New alternate text for the Image");
console.log(previewImage.alt);
console.log(previewImage.title);

//Event handling - events (user events -  click, key events, scroll)
//get the element of interest - button with an id of changeTextBtn
let changeTextBtn = document.querySelector("#changeTextBtn");
let demoText = document.querySelector("#demoText");

//we are handling the click event for the button with the id of changeTextBtn
changeTextBtn.addEventListener("click", function (event) {
    console.log("someone clicked me!");
    demoText.textContent = "I have been changed when you clicked";
    demoText.style.color = "orange";
    demoText.style.fontSize = "16px";
});

//use case 2 
let highlightSectionsBtn = document.querySelector("#highlightSectionsBtn");
highlightSectionsBtn.addEventListener("click", function (event) {
    //highlight all the sectons
    //document.querySelector("#about").classList.toggle("section-highlight");

    document.querySelectorAll("section").forEach(function (section) {
        section.classList.toggle("section-highlight");
    });
});

//get the text box with id nameInput
document.querySelector("#nameInput").addEventListener("input", function (event) {
    document.querySelector("#nameOutput").textContent = "Hello " + document.querySelector("#nameInput").value + "!";
});

//case 4 - character counter
let gtaCommentTextArea = document.querySelector("#commentInput");
let charCountParagraph = document.querySelector("#charCount");

gtaCommentTextArea.addEventListener("input", function (e) {
    //code goes here aka what will be executed when the event happens

    //count the number of characters
    let numberOfChars = gtaCommentTextArea.value.length;

    //prevent the user from typing after 60
    if (numberOfChars > 60) {
        e.preventDefault();
        gtaCommentTextArea.readOnly = true;
    } else {
        //update the paragraph
        charCountParagraph.textContent = "Characters: " + numberOfChars;
    }
    //number of words

});

//case 5 - keyboard events
let keyOutput = document.querySelector("#keyOutput");
document.addEventListener("keydown", function (event) {
    //updating the paragraph
    keyOutput.textContent = "You pressed: " + event.key;
});

//case  6a - todo list, wish list (Adding)
let wishListInput = document.querySelector("#wishlistInput");
let wishListButton = document.querySelector("#wishlistForm button");
//ul
let wishListItems = document.querySelector("#wishlistItems");

wishListButton.addEventListener("click", function (event) {
    event.preventDefault();

    //read whatever is in the wishListInput
    let wishListInputValue = wishListInput.value;

    //update the list if the wishListInputValue != null
    if (wishListInputValue != "") {
        //console.log(wishListInputValue);
        let li = document.createElement("li");
        let button = document.createElement("button");
        button.textContent = "Delete";
        li.textContent = wishListInputValue;


        //we are going to add an event Listener with the new dynamic elemet
        button.addEventListener("click", event => {
            li.remove();
        });


        li.appendChild(button);

        //we append the list to the ul
        wishListItems.appendChild(li);

        //finally we clear what  the user typed in the input field
        wishListInput.value = "";
    }
});

//case 6b - removing items from the wish list 
let deleteButtons = document.querySelectorAll("#wishlistItems button");
//console.log(deleteButtons);

//iterate aka loop through the buttons
deleteButtons.forEach(button => {
    button.addEventListener("click", event => {
        // console.log("delete button clicked");
        //how do we get the first list item in an ordered list given that the ul has an id of #wishListItems
        //a querySelector returns the first matching element

        //let first_li = document.querySelector("#wishlistItems li");
        //first_li.remove();
        //button.closest("li").remove();
        button.parentElement.remove();
    });
});

//case 7 - submit form / validation
//show what someone filled in the form
let submitButton = document.querySelector("#feedbackForm button");
let feedbackForm = document.querySelector("#feedbackForm");
let feedbackOutput = document.querySelector("#feedbackOutput");

feedbackForm.addEventListener("submit", event => {
    //prevent the form from being submitted normally
    event.preventDefault();
    //console.log("submit button clicked");

    //get thr values filled in the form
    const name = document.querySelector("#fanName");//name
    const email = document.querySelector("#fanEmail");//email
    const message = document.querySelector("#fanMessage");//message, textarea

    feedbackOutput.innerHTML =
        "<strong>Fan Feedback Submitted</strong><br>" +
        "<p>Name: " + name.value + "</p>" +
        "<p>Email: " + email.value + "</p>" +
        "<p>Message: " + message.value + "</p>"
        ;
    //clear the form fields
    name.value = "";
    email.value = "";
    message.value = "";

    //add success styles to the output div
    feedbackOutput.classList.add('success-text');
});

//forgotten
let resetBtn  = document.querySelector("#resetBtn");
resetBtn.addEventListener("click", event => {
    //undo the changed text
    demoText.textContent = 
        "Click the button to modify this text using JavaScript.";
    demoText.style.color = "white";
    demoText.style.fontSize = "16px";

    //undo the highlight of the sections
    //toggle will reomve if present and add if absent
    document.querySelectorAll("section").forEach(function (section) {
        //section.classList.toggle("section-highlight");
        section.classList.remove("section-highlight");
    });
})