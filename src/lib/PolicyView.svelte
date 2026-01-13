<script lang="ts">
    interface Props {
        selectedPolicy: any;
        editingPolicy: boolean;
        creatingPolicy: boolean;
    }

    let { selectedPolicy, editingPolicy = $bindable(), creatingPolicy = $bindable() }: Props = $props();
</script>

<div class="card mb-3 mt-1">
    <div class="card-header bg-dark text-white">
        <h2 class="mb-0">{selectedPolicy.name}</h2>
    </div>
    <div class="card-body">
        <pre class="card-text" style="white-space: pre-wrap">{selectedPolicy.content}</pre>
    </div>
    <hr>
    <div class="d-flex justify-content-between m-2">
        <button type="button" class="btn btn-dark" onclick={() => { editingPolicy = true; creatingPolicy = false;}}>
            Edit Policy
        </button>
        <button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal">
            Delete
        </button>
    </div>

    <div class="modal fade" id="deleteModal" tabindex="-1" aria-labelledby="deleteModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-body">
                    Are you sure you want to delete policy "{selectedPolicy.name}"?
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <form method="POST" action="?/delete" class="d-inline">
                        <input type="hidden" name="id" value="{selectedPolicy.id}">
                        <button type="submit" class="btn btn-danger">Delete Policy</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
