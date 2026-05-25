const btnDaftar = document.getElementById("btnDaftar");
const dataSiswa = document.getElementById("dataSiswa");

let nomor = 1;

btnDaftar.addEventListener("click", function(){

    const nama = document.getElementById("nama").value;
    const kelas = document.getElementById("kelas").value;
    const jurusan = document.getElementById("jurusan").value;

    if(nama === "" || kelas === "" || jurusan === ""){
        alert("Semua data harus diisi!");
        return;
    }

    const row = `
        <tr>
            <td>${nomor++}</td>
            <td>${nama}</td>
            <td>${kelas}</td>
            <td>${jurusan}</td>
        </tr>
    `;

    dataSiswa.innerHTML += row;

    document.getElementById("nama").value = "";
    document.getElementById("kelas").value = "";
    document.getElementById("jurusan").value = "";

});

const btnTambahTodo = document.getElementById("btnTambahTodo");
const todoList = document.getElementById("todoList");

btnTambahTodo.addEventListener("click", function(){

    const todoInput = document.getElementById("todoInput");

    if(todoInput.value === ""){
        alert("Tugas tidak boleh kosong!");
        return;
    }

    const li = document.createElement("li");

    li.classList.add("todo-item");

    li.innerHTML = `
        <span>${todoInput.value}</span>
        <button class="hapus-btn">Hapus</button>
    `;

    li.querySelector(".hapus-btn").addEventListener("click", function(){
        li.remove();
    });

    todoList.appendChild(li);

    todoInput.value = "";

});