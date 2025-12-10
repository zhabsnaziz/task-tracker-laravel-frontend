import { apiGet, apiSend, apiDelete } from "./api.js";

/* =======================================================
   Reset Form When Modal Closed
======================================================= */
function resetProjectForm() {
    document.getElementById("project_id").value = "";
    document.getElementById("projectForm").reset();
}

document.getElementById("projectModal")
    .addEventListener("hidden.bs.modal", resetProjectForm);


/* =======================================================
   Load All Tasks
======================================================= */
async function loadProjects() {
    try {
        let res = await apiGet("projects");

        let rows = "";
        res.data.forEach(p => {
            rows += `
            <tr>
                <td>${p.name}</td>
                <td>${statusLabel(p.status)}</td>
                <td>${p.tasks_count ?? 0}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editProject(${p.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteProject(${p.id})">Delete</button>
                </td>
            </tr>`;
        });

        document.querySelector("#projectTable tbody").innerHTML = rows;

    } catch (err) {
        console.error("Load error:", err);
        alert("Failed to load projects");
    }
}

window.editProject = async function(id){
    resetProjectForm();
    
    try {
        let res = await apiGet("projects/" + id);

        document.getElementById("project_id").value = res.data.id;
        document.getElementById("name").value = res.data.name;
        document.getElementById("status").value = res.data.status;

        document.getElementById("projectModalLabel").innerText = "Edit Project";

        let modal = new bootstrap.Modal(document.getElementById("projectModal"));
        modal.show();

    } catch (err) {
        console.error("Edit error:", err);
        alert("Failed to load project data");
    }
};

window.createProject = function() {
    resetProjectForm();
    
    document.getElementById("project_id").value = "";
    document.getElementById("projectForm").reset();
    document.getElementById("projectModalLabel").innerText = "Add Project";

    let modal = new bootstrap.Modal(document.getElementById("projectModal"));
    modal.show();
};

window.deleteProject = async function(id){
    if(!confirm("Delete this project?")) return;

    try {
        await apiDelete("projects/" + id);
        loadProjects();
    } catch (err) {
        console.error("Delete error:", err);
        alert("Failed to delete project");
    }
};

document.getElementById("projectForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    let id = document.getElementById("project_id").value;
    let formData = new FormData(this);

    try {
        if (id) {
            formData.append("_method", "PUT");
            await apiSend("projects/" + id, "POST", formData);
        } else {
            await apiSend("projects", "POST", formData);
        }

        let modal = bootstrap.Modal.getInstance(document.getElementById("projectModal"));
        modal.hide();

        loadProjects();

    } catch (err) {
        console.error("Save error:", err);
        alert("Failed to save project");
    }
});

loadProjects();


/* =======================================================
   Label Helpers
======================================================= */
function statusLabel(n) {
    return {
        1: "Planning",
        2: "On Progress",
        3: "Done"
    }[n] ?? "-";
}