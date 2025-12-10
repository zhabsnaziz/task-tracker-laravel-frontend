import { apiGet, apiSend, apiDelete } from "./api.js";

/* =======================================================
   Reset Form When Modal Closed
======================================================= */
function resetTaskForm() {
    document.getElementById("task_id").value = "";
    document.getElementById("taskForm").reset();
}

document.getElementById("taskModal")
    .addEventListener("hidden.bs.modal", resetTaskForm);


/* =======================================================
   Load All Tasks
======================================================= */
async function loadTasks() {
    try {
        let res = await apiGet("tasks");

        let rows = "";
        res.data.forEach(t => {
            rows += `
            <tr>
                <td>${t.title}</td>
                <td>${priorityLabel(t.priority)}</td>
                <td>${statusLabel(t.status)}</td>
                <td>${t.deadline ?? "-"}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editTask(${t.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteTask(${t.id})">Delete</button>
                </td>
            </tr>`;
        });

        document.querySelector("#taskTable tbody").innerHTML = rows;

    } catch (err) {
        console.error("Load error:", err);
        alert("Failed to load tasks");
    }
}

loadTasks();


/* =======================================================
   Load Projects for Dropdown
======================================================= */
async function loadProjectOptions() {
    try {
        let res = await apiGet("projects");
        
        let html = `<option value="">-- Select Project --</option>`;
        res.data.forEach(p => {
            html += `<option value="${p.id}">${p.name}</option>`;
        });

        document.getElementById("project_id").innerHTML = html;

    } catch (err) {
        console.error("Project list load error:", err);
    }
}

loadProjectOptions();


/* =======================================================
   Create Task (Open Modal)
======================================================= */
window.createTask = function () {
    resetTaskForm();
    document.getElementById("taskModalLabel").innerText = "Add Task";

    let modal = new bootstrap.Modal(document.getElementById("taskModal"));
    modal.show();
};


/* =======================================================
   Edit Task
======================================================= */
window.editTask = async function (id) {
    resetTaskForm();

    try {
        let res = await apiGet("tasks/" + id);

        document.getElementById("task_id").value = res.data.id;
        document.getElementById("project_id").value = res.data.project_id;
        document.getElementById("title").value = res.data.title;
        document.getElementById("priority").value = res.data.priority;
        document.getElementById("status").value = res.data.status;
        document.getElementById("deadline").value = res.data.deadline;

        document.getElementById("taskModalLabel").innerText = "Edit Task";

        let modal = new bootstrap.Modal(document.getElementById("taskModal"));
        modal.show();

    } catch (err) {
        console.error("Edit error:", err);
        alert("Failed to load task data");
    }
};


/* =======================================================
   Save / Update Task
======================================================= */
document.getElementById("taskForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    let id = document.getElementById("task_id").value;
    let formData = new FormData(this);

    try {
        if (id) {
            formData.append("_method", "PUT");
            await apiSend("tasks/" + id, "POST", formData);
        } else {
            await apiSend("tasks", "POST", formData);
        }

        let modal = bootstrap.Modal.getInstance(document.getElementById("taskModal"));
        modal.hide();

        loadTasks();

    } catch (err) {
        console.error("Save error:", err);
        alert("Failed to save task");
    }
});


/* =======================================================
   Delete Task
======================================================= */
window.deleteTask = async function (id) {
    if (!confirm("Delete this task?")) return;

    try {
        await apiDelete("tasks/" + id);
        loadTasks();
    } catch (err) {
        console.error("Delete error:", err);
        alert("Failed to delete task");
    }
};


/* =======================================================
   Label Helpers
======================================================= */
function priorityLabel(n) {
    return {
        1: "Low",
        2: "Medium",
        3: "High"
    }[n] ?? "-";
}

function statusLabel(n) {
    return {
        1: "Todo",
        2: "Doing",
        3: "Review",
        4: "Done"
    }[n] ?? "-";
}
