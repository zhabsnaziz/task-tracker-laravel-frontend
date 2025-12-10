import { apiGet } from "./api.js";

async function loadAnalytics() {
    try {
        /* =========================
           TOTAL TASKS
        ========================= */
        const taskCountArr = await apiGet("analytics/task-count");
        const totalTasks = taskCountArr.reduce((sum, p) => sum + p.tasks_count, 0);
        document.getElementById("totalTasks").innerText = totalTasks;

        /* =========================
           STATUS SUMMARY
        ========================= */
        const statusArr = await apiGet("analytics/status-summary");

        let done = 0, pending = 0;

        statusArr.forEach(p => {
            done += p.summary.done;
            pending += (p.summary.todo + p.summary.doing + p.summary.review);
        });

        document.getElementById("doneCount").innerText = done;
        document.getElementById("pendingCount").innerText = pending;

        /* =========================
           PROGRESS
        ========================= */
        const progressArr = await apiGet("analytics/progress");

        let avgProgress = 0;
        if (progressArr.length > 0) {
            avgProgress = progressArr.reduce((s, p) => s + p.progress_percent, 0) / progressArr.length;
        }
        document.getElementById("progressPercent").innerText = avgProgress.toFixed(1) + "%";

        /* =========================
           CHARTS
        ========================= */
        renderStatusPieChart(done, pending);
        renderTaskTrendChart();
        renderProjectSummaryChart(taskCountArr);
        renderProblematicChart();

    } catch (err) {
        console.error("Analytics load error:", err);
        alert("Failed to load analytics.");
    }
}

/* =========================
   STATUS PIE CHART
========================= */
function renderStatusPieChart(done, pending) {
    const options = {
        chart: { type: "pie", height: 250 },
        labels: ["Done", "Pending"],
        series: [done, pending]
    };
    new ApexCharts(document.querySelector("#chartStatusPie"), options).render();
}

/* =========================
   DONE PER MONTH
========================= */
async function renderTaskTrendChart() {
    try {
        const res = await apiGet("analytics/done-per-month");

        const categories = res.map(r => `Month ${r.month}`);
        const values = res.map(r => r.total);

        const options = {
            chart: { type: "line", height: 250 },
            series: [{ name: "Done Tasks", data: values }],
            xaxis: { categories }
        };

        new ApexCharts(document.querySelector("#chartTaskTrend"), options).render();

    } catch (err) {
        console.error("Trend chart error:", err);
    }
}

/* =========================
   PROJECT SUMMARY BAR
========================= */
function renderProjectSummaryChart(projectArr) {
    const categories = projectArr.map(p => p.project_name);
    const values = projectArr.map(p => p.tasks_count);

    const options = {
        chart: { type: "bar", height: 250 },
        series: [{ name: "Tasks", data: values }],
        xaxis: { categories }
    };

    new ApexCharts(document.querySelector("#chartProjectSummary"), options).render();
}

/* =========================
   PROBLEMATIC PROJECTS
========================= */
async function renderProblematicChart() {
    try {
        const res = await apiGet("analytics/problematic");

        const names = res.map(p => p.project_name);
        const overdue = res.map(p => p.overdue_tasks);

        const options = {
            chart: { type: "bar", height: 250 },
            series: [{ name: "Overdue Tasks", data: overdue }],
            xaxis: { categories: names }
        };

        new ApexCharts(document.querySelector("#chartProblematic"), options).render();

    } catch (err) {
        console.error("Problematic chart error:", err);
    }
}

// Start
loadAnalytics();
