<!DOCTYPE html>
<html>
<head>
    <title>{{ $title ?? "My App" }}</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/apexcharts"></script>
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

    <style>
        body { background: #f5f6fa; }
        .sidebar {
            min-height: 100vh;
            background: #fff;
            border-right: 1px solid #ddd;
        }
        .sidebar a {
            padding: 12px;
            display: block;
            text-decoration: none;
            color: #333;
        }
        .sidebar a:hover {
            background: #f0f0f0;
        }
        .navbar-brand { font-weight: bold; }
    </style>
</head>
<body>

<div class="d-flex">
    <div class="sidebar p-3">
        <h4>Main Menu</h4>
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard Analytics</a>
        <a href="/projects">Projects</a>
        <a href="/tasks">Tasks</a>
    </div>

    <div class="flex-grow-1 p-4">
        <h2 class="mb-4">{{ $title ?? "" }}</h2>
        @yield("content")
    </div>
</div>

@yield("scripts")

</body>
</html>
