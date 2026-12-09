const input = document.getElementById("noteInput");
const button = document.getElementById("add-btn");
const list = document.getElementById("notes");
button.addEventListener("click", function(){
    const text = input.value.trim();
    if(text === "") {
        alert("Please enter a note.");
        return;
    }
    const li = document.createElement("li");
    li.textContent = text;
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    li.appendChild(delBtn);
    delBtn.addEventListener("click", function(){
        li.remove();
    });
    list.appendChild(li);
    input.value = "";
});