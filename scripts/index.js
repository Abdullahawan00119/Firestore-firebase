import { addDoc, collection, Timestamp, getDocs, query, orderBy, deleteDoc, doc, updateDoc, arrayUnion, arrayRemove } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { db } from "./config.js";
const form = document.querySelector("#todoForm");
const todoTitle = document.querySelector("#todoInput");
const todoDisc = document.querySelector("#todoDesciption");
const TodoContainer = document.querySelector("#todoContainer");

const allTodo = [];
const rednerTodo = (arr) => {
  TodoContainer.innerHTML = ""
  arr.map((item) => {
    TodoContainer.innerHTML += `
  <div class="bg-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition duration-200">
    <div class="flex justify-between items-start">
      <div>
        <h2 class="text-lg font-semibold text-gray-800 mb-1">${item.title}</h2>
        <p class="text-gray-600 text-sm">${item.disc}</p>
      </div>
      <div class="flex space-x-2">
        <button 
          
          class="px-3 py-1 text-sm bg-yellow-400 hover:bg-yellow-500 text-white rounded-md transition"
          id="update"
        >
          Update
        </button>
        <button 
         
          class="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md transition"
          id="delete"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
`
  })
  const update = document.querySelectorAll("#update");
  update.forEach((btn, index) => {
    btn.addEventListener("click", async () => {
      const updTodoTitle = prompt("Please Enter the Toto Title", allTodo[index].title)
      const updTodoDisc = prompt("Please Enter the Toto Discription", allTodo[index].disc)
      const UpdateData = doc(db, "Todo", allTodo[index].id);
      // Set the "capital" field of the city 'DC'
      await updateDoc(UpdateData, {
        title: updTodoTitle,
        disc: updTodoDisc
      });
      allTodo[index].title = updTodoTitle
      allTodo[index].disc = updTodoDisc
      rednerTodo(allTodo)

    })
  })
  const deleteItem = document.querySelectorAll("#delete");
  deleteItem.forEach((btn, index) => {
    btn.addEventListener("click", async () => {
      console.log(allTodo[index]);
      const todoRef = doc(db, "Todo", allTodo[index].id);

      await deleteDoc(todoRef);
      allTodo.splice(index, 1)
      rednerTodo(allTodo)
    })
  })
}


const getDataDB = async () => {
  const q = query(collection(db, "Todo"), orderBy("time", "desc"));
  const querySnapshot = await getDocs(q);
  querySnapshot.forEach((doc) => {
    allTodo.push({ ...doc.data(), id: doc.id })
  });
  rednerTodo(allTodo)
}
getDataDB()

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  console.log(todoTitle.value);
  const userData = {
    title: todoTitle.value,
    disc: todoDisc.value,
    time: Timestamp.fromDate(new Date())
  }
  try {
    const docRef = await addDoc(collection(db, "Todo"), userData);
    allTodo.push({ ...userData, id: docRef.id })
    console.log(allTodo);
    rednerTodo(allTodo);

    console.log("Document written with ID: ", docRef.id);
  } catch (e) {
    console.error("Error adding document: ", e);
  }
  todoTitle.value = ""
  todoDisc.value = ""

})


