<script lang="ts">
    interface Props {
        details?: any;
    }

    let { details = {} }: Props = $props();
</script>

<div class="row justify-content-center mt-5">
    <div class="col-md-8 col-lg-6 text-center border-bottom">
        <h1 class="display-4 mb-4 text-dark">OPA POLICY EDITOR</h1>
    </div>
</div>
<div>
    <div class="row justify-content-center mt-5">
        <div class="col-md-6 col-lg-4">
            <div class="card shadow">
                <div class="card-body">
                    <h2 class="card-title text-center mb-4">Login</h2>
                    <form method="POST" action="?/login">
                        <div class="mb-3">
                            <label for="username" class="form-label">Username</label>
                            <input type="text" class="form-control" id="username" name="username" placeholder="Enter your username" required>
                        </div>
                        <div class="mb-3">
                            <label for="password" class="form-label">Password</label>
                            <input type="password" class="form-control" id="password" name="password" placeholder="Enter your password" required>
                        </div>
                        <div class="d-grid">
                            <button type="submit" class="btn btn-dark">Login</button>
                        </div>
                        {#if details.field == "login" && details.message != ""}
                            <div class="alert alert-danger mt-3" role="alert">
                                {details.message}
                            </div>
                        {/if}
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>