<script lang="ts">
    import { enhance } from '$app/forms';

    interface Props {
        selectedPolicy: any;
        editingPolicy: boolean;
        creatingPolicy: boolean;
        data: any;
    }

    let {
        selectedPolicy = $bindable(),
        editingPolicy = $bindable(),
        creatingPolicy = $bindable(),
        data
    }: Props = $props();

    console.log(data)
</script>

<div class="row border">
    <div class="col-3">
        <div class="container my-1">
            <button onclick={function() { selectedPolicy = null; editingPolicy = false; creatingPolicy = true}} type="button" class="btn w-100 btn-dark rounded-pill">+ New Policy</button>
        </div>
    </div>
    <div class="col-5">
        <div class="container d-flex justify-content-start my-1">
            <div class="d-flex align-items-center">
                <form method="POST" action="?/bundlePolicies" use:enhance>
                    <button type="submit" class="btn btn-dark w-100 rounded-pill">Bundle all Policies</button>
                </form>
            </div>
        </div>
    </div>
    <div class="col-4">
        <div class="container d-flex justify-content-end my-1">
            <div class="d-flex align-items-center">
                <p class="m-0 me-2">Logged in as {data?.user?.email}</p>
                <p class="m-0 mx-2">/</p>
                <form method="POST" action="?/logout" class="d-flex">
                    <button type="submit" class="btn btn-outline-secondary">Logout</button>
                </form>
            </div>
        </div>
    </div>
</div>