@extends('layouts.app', ['title' => 'Tasks'])

@section('content')

<div class="mb-3">
    <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#taskModal">Add Task</button>
</div>

<div class="card shadow-sm">
    <div class="card-body">
        <table class="table" id="taskTable">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Deadline</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody></tbody>
        </table>
    </div>
</div>

<!-- Modal -->
<div class="modal fade" id="taskModal">
    <div class="modal-dialog">
        <form id="taskForm" class="modal-content">

            <div class="modal-header">
                <h5 id="taskModalLabel">Task Form</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">

                <input type="hidden" id="task_id" name="id">

                <div class="mb-3">
                    <label>Project</label>
                    <select class="form-control" id="project_id" name="project_id"></select>
                </div>

                <div class="mb-3">
                    <label>Title</label>
                    <input class="form-control" id="title" name="title">
                </div>

                <div class="mb-3">
                    <label>Priority</label>
                    <select class="form-control" id="priority" name="priority">
                        <option value="">— Select Priority —</option>
                        <option value="1">low</option>
                        <option value="2">medium</option>
                        <option value="3">high</option>
                    </select>
                </div>

                <div class="mb-3">
                    <label>Status</label>
                    <select class="form-control" id="status" name="status">
                        <option value="">— Select Status —</option>
                        <option value="1">todo</option>
                        <option value="2">doing</option>
                        <option value="3">review</option>
                        <option value="4">done</option>
                    </select>
                </div>

                <div class="mb-3">
                    <label>Deadline</label>
                    <input type="date" class="form-control" id="deadline" name="deadline">
                </div>

            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                <button class="btn btn-primary">Save</button>
            </div>

        </form>
    </div>
</div>

@endsection

@section('scripts')
    @vite([
        'resources/js/api.js',
        'resources/js/tasks.js'
    ])
@endsection