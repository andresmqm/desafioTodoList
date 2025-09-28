let tareas = [
      { id: 1, nombre: "Leer las guias", completada: false },
      { id: 2, nombre: "Hacer el desafio", completada: true },
      { id: 3, nombre: "Enviar el desafio", completada: false }
    ];

    let idActual = 4;

    function renderizar() {
      const todoList = document.getElementById("listaTareas");
      todoList.innerHTML = "";


      tareas.forEach(t => {
        let fila = document.createElement("tr");



        let tareaId = document.createElement("td");
        tareaId.textContent = t.id;



        let texto = document.createElement("td");
        texto.textContent = t.nombre;
        if (t.completada) texto.classList.add("completed");



        let tareaHecha = document.createElement("td");
        let hecha = document.createElement("input");
        hecha.type = "checkbox";
        hecha.checked = t.completada;
        hecha.onclick = () => toggleCompletada(t.id);
        tareaHecha.appendChild(hecha);



        let eliminarTarea = document.createElement("td");
        let btn = document.createElement("button");
        btn.textContent = "X";
        btn.className = "delete-btn";
        btn.onclick = () => borrarTarea(t.id);
        eliminarTarea.appendChild(btn);

        fila.appendChild(tareaId);
        fila.appendChild(texto);
        fila.appendChild(tareaHecha);
        fila.appendChild(eliminarTarea);

        todoList.appendChild(fila);
      });


      document.getElementById("total").textContent = tareas.length;
      document.getElementById("realizadas").textContent = tareas.filter(t => t.completada).length;
    }

    function agregarTarea() {
      const input = document.getElementById("nuevaTarea");
      const texto = input.value.trim();
      if (texto === "") return alert("Escribe una tarea");

      tareas.push({ id: idActual++, nombre: texto, completada: false });
      input.value = "";
      renderizar();
    }

    function borrarTarea(id) {
      tareas = tareas.filter(t => t.id !== id);
      renderizar();
    }

    function toggleCompletada(id) {
      let tarea = tareas.find(t => t.id === id);
      if (tarea) tarea.completada = !tarea.completada;
      renderizar();
    }

    renderizar();