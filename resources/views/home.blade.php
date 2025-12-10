@extends('layouts.app')

@section('content')
<div class="card shadow-sm">
    <div class="card-body">
        <h3>Welcome to Your App</h3>
        <p class="text-muted">Use the sidebar to navigate through the application.</p>

        <div class="mt-3">
            <a href="/dashboard" class="btn btn-primary">View Dashboard</a>
            <a href="/projects" class="btn btn-success">Manage Projects</a>
            <a href="/tasks" class="btn btn-warning">Manage Tasks</a>
        </div>
    </div>
</div>
@endsection
