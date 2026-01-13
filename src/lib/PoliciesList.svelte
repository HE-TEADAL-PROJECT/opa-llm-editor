<script lang="ts">
    interface Props {
        selectedPolicy: any;
        editingPolicy: boolean;
        creatingPolicy: boolean;
        policies?: Array<any>;
        updatePoliciesFilter: (event: any) => void;
    }

    let {
        selectedPolicy = $bindable(),
        editingPolicy = $bindable(),
        creatingPolicy = $bindable(),
        policies = [],
        updatePoliciesFilter
    }: Props = $props();
</script>

<div class="col-3 overflow-auto" style="height: 100vh;">
    <div class="container my-1">
        <div class="input-group">
            <input type="search" class="form-control text-center" placeholder="Search policies by name" oninput={updatePoliciesFilter} />
        </div>
    </div>
    {#if policies && policies.length > 0}
        {#each policies as policy}
            <div class="container my-1">
                <button type="button" class="btn w-100 btn-outline-secondary" onclick={function() { selectedPolicy = policy; editingPolicy = false; creatingPolicy = false;}}>{policy.name}</button>
            </div>
        {/each}
    {:else}
        <button disabled type="button" class="btn w-100 btn-outline-secondary">No Policies</button>
    {/if}
</div>