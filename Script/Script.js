var Task = [];

// display array
function displaytask() {
    console.clear()

    Task.forEach( function (Task ,index) {
        console.log( (index +1) + "->" + Task);
    });
}
displaytask();

// add feature
function addtask() {
    var newtask = prompt("Enter new task to add: ");
    Task.push(newtask);
    displaytask();   
}

// remove feature
function removetask(){
    var selectedindex = +prompt("Enter task number to delete: ");
    Task.splice(selectedindex - 1 , 1);
    displaytask();

}

//update feature
function uptask(){
    var selectedindex = +prompt("Enter Task number to edit:");
    var uptask = prompt("Enter the new Task name");
    Task.splice(selectedindex - 1, 1 , uptask);
    displaytask();
}