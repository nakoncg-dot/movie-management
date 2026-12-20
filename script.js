// 1. Data stored in an array of objects
let movies = [
  { id: 1, title: "Avengers", year: 2012, genre: "Action" },
  { id: 2, title: "Titanic", year: 1997, genre: "Romance" }
];

let editIndex = null; // null = adding, number = editing that row

const idInput = document.getElementById("movieId");
const titleInput = document.getElementById("movieTitle");
const yearInput = document.getElementById("movieYear");
const genreInput = document.getElementById("movieGenre");
const saveBtn = document.getElementById("saveBtn");
const tableBody = document.getElementById("tableBody");

// 2. LOAD: show the array in the table
function render() {
  tableBody.innerHTML = "";
  movies.forEach((m, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${m.id}</td>
        <td>${m.title}</td>
        <td>${m.year}</td>
        <td>${m.genre}</td>
        <td>
          <button onclick="editMovie(${index})">Edit</button>
          <button onclick="deleteMovie(${index})">Delete</button>
        </td>
      </tr>`;
  });
}

function clearForm() {
  idInput.value = "";
  titleInput.value = "";
  yearInput.value = "";
  genreInput.value = "";
}

// 3. ADD and UPDATE share one button
saveBtn.addEventListener("click", function () {
  const movie = {
    id: Number(idInput.value),
    title: titleInput.value.trim(),
    year: Number(yearInput.value),
    genre: genreInput.value
  };

  if (!idInput.value || !movie.title || !yearInput.value || !movie.genre) {
    alert("Please fill in all fields.");
    return;
  }
  const duplicate = movies.some((m, i) => m.id === movie.id && i !== editIndex);
if (duplicate) {
  alert("This ID already exists.");
  return;
}

  if (editIndex === null) {
    // ADD
    movies.push(movie);
  } else {
    // UPDATE
    movies[editIndex] = movie;
    editIndex = null;
    saveBtn.textContent = "Add Movie";
  }

  clearForm();
  render();
});

// 4. EDIT: copy the row's data back into the form
function editMovie(index) {
  const m = movies[index];
  idInput.value = m.id;
  titleInput.value = m.title;
  yearInput.value = m.year;
  genreInput.value = m.genre;

  editIndex = index;
  saveBtn.textContent = "Update Movie";
}

// 5. DELETE
function deleteMovie(index) {
  if (confirm("Delete this movie?")) {
    movies.splice(index, 1);
    render();
  }
}

render(); // show the starting data when the page opens