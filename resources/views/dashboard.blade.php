@extends('layouts.app', ['title' => 'Dashboard Analytics'])

@section('content')

<div class="row">

    <div class="col-md-4">
        <div class="card shadow-sm mb-3">
            <div class="card-body">
                <h5>Total Tasks</h5>
                <h2 id="totalTasks" class="text-primary">0</h2>
            </div>
        </div>
    </div>

    <div class="col-md-4">
        <div class="card shadow-sm mb-3">
            <div class="card-body">
                <h5>Done</h5>
                <h2 id="doneCount" class="text-success">0</h2>
            </div>
        </div>
    </div>

    <div class="col-md-4">
        <div class="card shadow-sm mb-3">
            <div class="card-body">
                <h5>Pending</h5>
                <h2 id="pendingCount" class="text-danger">0</h2>
            </div>
        </div>
    </div>

</div>

<!-- Progress -->
<div class="card shadow-sm mb-4">
    <div class="card-body">
        <h5>Progress</h5>
        <h3 id="progressPercent">0%</h3>
    </div>
</div>

<!-- Charts -->
<div class="row">

    <div class="col-md-4">
        <div class="card shadow-sm mb-4">
            <div class="card-body">
                <h5>Status Chart</h5>
                <div id="chartStatusPie"></div>
            </div>
        </div>
    </div>

    <div class="col-md-4">
        <div class="card shadow-sm mb-4">
            <div class="card-body">
                <h5>Task Trend</h5>
                <div id="chartTaskTrend"></div>
            </div>
        </div>
    </div>

    <div class="col-md-4">
        <div class="card shadow-sm mb-4">
            <div class="card-body">
                <h5>Tasks per Project</h5>
                <div id="chartProjectSummary"></div>
            </div>
        </div>
    </div>

</div>

<!-- Problematic Projects -->
<div class="row">
    <div class="col-md-12">
        <div class="card shadow-sm mb-4">
            <div class="card-body">
                <h5>Problematic Projects</h5>
                <div id="chartProblematic"></div>
            </div>
        </div>
    </div>
</div>

@endsection

@section('scripts')
@vite([
    'resources/js/api.js',
    'resources/js/analytics.js'
])
@endsection
