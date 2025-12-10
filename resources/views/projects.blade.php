@extends('layouts.app', ['title' => 'Projects'])

@section('content')

<div class="mb-3">
    <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#projectModal">Add Project</button>
</div>

<div class="card shadow-sm">
    <div class="card-body">
        <table class="table" id="projectTable">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Status</th>
                    <th>Tasks</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody></tbody>
        </table>
    </div>
</div>

<!-- Modal -->
<div class="modal fade" id="projectModal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">

            <div class="modal-header">
                <h5 class="modal-title" id="projectModalLabel">Add Project</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">
                <form id="projectForm">
                    <input type="hidden" id="project_id" name="id">

                    <div class="mb-3">
                        <label class="form-label">Project Name</label>
                        <input type="text" class="form-control" id="name" name="name" required>
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Status</label>
                        <select class="form-select" id="status" name="status" required>
                            <option value="">— Select Status —</option>
                            <option value="1">Planning</option>
                            <option value="2">On Progress</option>
                            <option value="3">Done</option>
                        </select>
                    </div>
                </form>
            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                <button class="btn btn-primary" form="projectForm">Save</button>
            </div>

        </div>
    </div>
</div>


@endsection

@section('scripts')
    @vite([
        'resources/js/api.js',
        'resources/js/projects.js'
    ])
@endsection

