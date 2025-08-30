const inputTarea = document.querySelector('form input');
const addBtn = document.querySelector('.input-submit');
const ul = document.querySelector("ul");
const empty = document.querySelector(".empty");
const searchInput = document.getElementById("search");

const modal = document.getElementById("modal");
const modalTextarea = document.getElementById("modal-textarea");
const modalClose = document.getElementById("modal-close");

let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
tareas = tareas.map(t => typeof t === "string" ? { texto: t, detalles: "" } : t);

let tareaSeleccionada = null;
let tareaAEliminar = null;
let indexAEliminar = null; // <-- Nuevo

renderTareas();

addBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const text = inputTarea.value.trim();
    if (text !== "") {
        tareas.push({ texto: text, detalles: "" });
        localStorage.setItem("tareas", JSON.stringify(tareas));
        inputTarea.value = "";
        renderTareas();
    }
});

function renderTareas() {
    ul.innerHTML = "";
    if (tareas.length === 0) {
        empty.style.display = "block";
    } else {
        empty.style.display = "none";

        tareas.forEach((tarea, index) => {
            const li = document.createElement("li");
            const p = document.createElement("p");
            p.textContent = tarea.texto;

            p.addEventListener("click", () => {
                tareaSeleccionada = index;
                modalTextarea.value = tarea.detalles || "";
                document.getElementById("modal-title").textContent = tarea.texto;
                modal.style.display = "flex";
            });

            li.appendChild(p);
            li.appendChild(addDeleteBtn(index));
            ul.appendChild(li);
        });
    }
}

modalClose.addEventListener("click", () => {
    if (tareaSeleccionada !== null) {
        tareas[tareaSeleccionada].detalles = modalTextarea.value;
        localStorage.setItem("tareas", JSON.stringify(tareas));
        tareaSeleccionada = null;
    }
    modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modalClose.click();
    }
});

function addDeleteBtn(index) {
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "btn-delete";
    // NO elimines aquí, solo muestra el modal de confirmación
    deleteBtn.addEventListener("click", (e) => {
        e.preventDefault();
        tareaAEliminar = e.target.closest('li');
        indexAEliminar = index;
        document.getElementById('confirm-modal').style.display = 'flex';
    });
    return deleteBtn;
}

searchInput.addEventListener("input", () => {
    const filtro = searchInput.value.toLowerCase();
    document.querySelectorAll("ul li").forEach(li => {
        const texto = li.querySelector("p").textContent.toLowerCase();
        li.style.display = texto.includes(filtro) ? "flex" : "none";
    });
});

// Si confirmas, elimina la tarea
document.getElementById('confirm-delete').onclick = function() {
    if (indexAEliminar !== null) {
        tareas.splice(indexAEliminar, 1);
        localStorage.setItem("tareas", JSON.stringify(tareas));
        renderTareas();
        tareaAEliminar = null;
        indexAEliminar = null;
    }
    document.getElementById('confirm-modal').style.display = 'none';
};

// Si cancelas, no elimina nada
document.getElementById('cancel-delete').onclick = function() {
    tareaAEliminar = null;
    indexAEliminar = null;
    document.getElementById('confirm-modal').style.display = 'none';
};