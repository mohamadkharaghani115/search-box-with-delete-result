const submit = document.querySelector("#submit");
const div = document.querySelector("#div");
const searchBox = document.querySelector("#searchBox");
let users = JSON.parse(localStorage.getItem("users")) || [];
submit.addEventListener("submit" , (e)=>{
    const data = {
        nam: e.target.name.value,
        age: e.target.age.value,
        id: generateUniqueId(),
    }
    localStorage.setItem("users", JSON.stringify(users))
    users.push(data);
    rander( users , div)
    submit.reset()
    console.log(users);
    e.preventDefault();
})
function rander(list , container){
    container.innerHTML = ""
    list.forEach((student) => {
        const box = document.createElement("div");
        box.classList.add("box")
        box.setAttribute("id" , student.id)


        box.innerHTML = `
        <div>${student.nam}</div>
        <div>${student.age}</div>
        <button class="deleteBTN">حذف</button>
        `;

        container.appendChild(box)
    });
}

searchBox.addEventListener("input", (e) => {
    const userKeyword = e.target.value;
    const searchResult = users.filter((student) => 
    student.nam.toLowerCase().includes(userKeyword.toLowerCase())
    );
    rander(searchResult, div)
});

rander(users, div)

div.addEventListener("click" , (e) => {
    if(e.target.classList.contains("deleteBTN")) {
        const deleteUserID = e.target.parentElement.id;
        
        deleteUser(deleteUserID)
    }
})
 function deleteUser(id){
    const newUsers = users.filter(student => student.id != id);

    users = newUsers;

    localStorage.setItem("users" , JSON.stringify(newUsers))
    rander(users , div)

 }










function generateUniqueId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0; // Random number between 0 and 15
        const v = c === 'x' ? r : (r & 0x3 | 0x8); // For 'x', any random number; for 'y', ensure we get a value 8-11
        return v.toString(16); // Convert to hexadecimal
    });
};
