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
        <h2 class="mb-0">Edit {selectedPolicy.name}</h2>
    </div>
    <div class="card-body">
        <form method="POST" action="?/editPolicy">
            <input type="hidden" name="id" value="{selectedPolicy.id}">
            <div class="mb-3">
                <label for="name" class="form-label">Name</label>
                <input type="text" class="form-control" id="name" name="name" value={selectedPolicy.name}>
            </div>
            <div class="mb-3">
                <label for="content" class="form-label">Content</label>
                <textarea class="form-control" id="content" name="content" rows="10">{selectedPolicy.content}</textarea>
            </div>
            <div class="d-flex justify-content-between">
                <div>
                    <button type="button" class="btn btn-secondary" onclick={function() { editingPolicy = false; creatingPolicy = false}}>Cancel</button>
                </div>
                <div>
                    <button type="submit" class="btn btn-dark">Update</button>
                </div>
            </div>
        </form>
    </div>
</div>