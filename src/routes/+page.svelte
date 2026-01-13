<script lang="ts">
	import type { PageData, ActionData } from './$types';
    import Login from '$lib/Login.svelte';
    import Header from '$lib/Header.svelte';
    import PoliciesList from '$lib/PoliciesList.svelte';
    import PolicyView from '$lib/PolicyView.svelte';
    import PolicyCreate from '$lib/PolicyCreate.svelte';
    import PolicyEdit from '$lib/PolicyEdit.svelte';

	// export let data: PageData;
    // export let form: ActionData;

    // export let { success, details }: any = {};

    interface Props {
        data?: PageData;
        form?: ActionData;
    }

    const {data, form}: Props = $props()

    let success: any = $state({})
    let details: any = $state({})

 	// $: ({ success, details } = form ?? {
    //     success: undefined,
    //     details: { field: '', message: '' },
 	// });
    $effect(() => {
        if(!form) {
            details = { field: '', message: '' }
        } else {
            success = form.success
            details = form.details
        }
    });


    // export let policies: any
    let policies: any = $state([])
    // $: policies = Array.isArray(data.policies) ? data.policies : [];
    $effect(() => {
        if(data?.policies) {
            policies = Array.isArray(data.policies) ? data.policies : [];
        }
    });


    // export let selectedPolicy: any = null
    let selectedPolicy: any = $state(null)
    // export let editingPolicy = false
    let editingPolicy = $state(false)
    // export let creatingPolicy = false
    let creatingPolicy = $state(false)

    function updatePoliciesFilter(event: any) {
        const filter = event.target.value
        policies = Array.isArray(data?.policies) ? data.policies : [];
        if (filter) {
            policies = policies.filter((policy: { name: string; }) => policy.name.toLowerCase().includes(filter.toLowerCase()))
        }
        editingPolicy = false
        creatingPolicy = false
        selectedPolicy = null
    }
</script>

<div>
    {#if !data?.user}
        <Login details={details} />
    {:else}
    <div class="container-fluid text-left">
        <Header bind:selectedPolicy={selectedPolicy} bind:editingPolicy={editingPolicy} bind:creatingPolicy={creatingPolicy} data={data}/>
        <div class="row justify-content-start">
            <PoliciesList bind:selectedPolicy={selectedPolicy} bind:editingPolicy={editingPolicy} bind:creatingPolicy={creatingPolicy} policies={policies} updatePoliciesFilter={updatePoliciesFilter}/>
            <div class="col-9 border-start">
                {#if selectedPolicy && !editingPolicy && !creatingPolicy}
                    <PolicyView selectedPolicy={selectedPolicy} bind:editingPolicy={editingPolicy} bind:creatingPolicy={creatingPolicy}/>
                {:else if !selectedPolicy && !editingPolicy && creatingPolicy}
                    <PolicyCreate/>
                {:else if selectedPolicy && editingPolicy && !creatingPolicy}
                    <PolicyEdit selectedPolicy={selectedPolicy} bind:editingPolicy={editingPolicy} bind:creatingPolicy={creatingPolicy}/>
                {/if}
                {#if success && details.field != "" && details.message != ""}
                    <div class="alert alert-success mt-3" role="alert">
                        {details.message}
                        <button type="button" class="btn-close float-end" data-bs-dismiss="alert" aria-label="Close" onclick={() => { success = undefined; details = { field: '', message: '' } }}></button>
                    </div>
                {/if}
                {#if !success && details.field != "" && details.message != ""}
                    <div class="alert alert-danger mt-3" role="alert">
                        {details.message}
                        <button type="button" class="btn-close float-end" data-bs-dismiss="alert" aria-label="Close" onclick={() => { success = undefined; details = { field: '', message: '' } }}></button>
                    </div>
                {/if}
            </div>
        </div>
    </div>
    {/if}
</div>