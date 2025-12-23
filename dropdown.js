function show() {
  let val = document.getElementById("lang").value;
  document.getElementById("result").innerText =
    val ? "You selected: " + val : "";
  input.value = "";
}  

function show()
{
    let box = document.getElementById('name').value;
    document.getElementById("result").innerHTML = box;
    document.getElementById(" ").remove = box; 
    input.value = "";
}

function show() {
    let box = document.getElementById('name').value;
    document.getElementById("result").innerText = box;
     document.getElementById.remove("");
     input.value = "";
}


//////////

// function show() {
//     let input = document.getElementById("name");
//     let list = document.getElementById("result");

//     let value = input.value.trim();

//     // Empty check
//     if (value === " ") {
//         alert("Please enter a value");
//         return;
//     }

//     // Create list item
//     let li = document.createElement("li");
//     li.innerText = value;

//     // Add to list
//     list.appendChild(li);

//     // Clear input
//     input.value = "";
// }