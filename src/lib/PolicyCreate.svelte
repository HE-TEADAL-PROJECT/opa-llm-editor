<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	
	let policyName = '';
	let policyContent = 'package envoy.authz';
	
	let isGenerating = false;
	let errorMessage = '';
	let successMessage = '';

	const handleGenerateSubmit: SubmitFunction = () => {
		isGenerating = true;
		errorMessage = '';
		successMessage = '';

		return async ({ result, update }) => {
			if (result.type === 'success' && result.data?.generatedCode) {
				policyContent = result.data.generatedCode;
				successMessage = result.data.details?.message || 'Policy generated successfully!';
			} else if (result.type === 'failure') {
				errorMessage = result.data?.details?.message || 'Failed to generate policy.';
			} else if (result.type === 'error') {
				console.error('Form submission error:', result.error);
				errorMessage = 'An unexpected error occurred during generation.';
			}
			
			isGenerating = false;
		};
	};
</script>

<div class="card mb-3 mt-1">
	<div class="card-header bg-dark text-white">
		<h2 class="mb-0">Create New Policy</h2>
	</div>
	<div class="card-body">
		{#if errorMessage}
			<div class="alert alert-danger alert-dismissible fade show" role="alert">
				{errorMessage}
				<button type="button" class="btn-close" aria-label="Close" on:click={() => errorMessage = ''}></button>
			</div>
		{/if}
		
		{#if successMessage}
			<div class="alert alert-success alert-dismissible fade show" role="alert">
				{successMessage}
				<button type="button" class="btn-close" aria-label="Close" on:click={() => successMessage = ''}></button>
			</div>
		{/if}
		
		<form method="POST" action="?/newPolicy" id="create-policy-form">
			<div class="mb-3">
				<label for="new-name" class="form-label">Name</label>
				<input
					type="text"
					class="form-control"
					id="new-name"
					name="name"
					placeholder="Policy name"
					bind:value={policyName}
					required
				>
			</div>
			<div class="mb-3">
				<label for="new-content" class="form-label">Content</label>
				<textarea
					class="form-control"
					id="new-content"
					name="content"
					placeholder="Rego code describing the Policy..."
					rows="10"
					bind:value={policyContent}
					required
				></textarea>
				<div class="form-text">
					Enter a description of the policy you want to create, or write Rego code directly.
				</div>
			</div>
			<button
				type="submit"
				class="btn btn-dark w-100 mb-3"
				disabled={isGenerating || !policyName.trim() || !policyContent.trim()}
			>
				Create Policy
			</button>
		</form>
		<div class="w-full flex justify-end mt-2 mb-3">
			<form
				method="POST"
				action="?/generatePolicy"
				use:enhance={handleGenerateSubmit}
			>
				<input type="hidden" name="content" bind:value={policyContent} />
				<button
					type="submit"
					class="btn btn-outline-secondary"
					disabled={isGenerating || !policyContent.trim()}
					aria-label="Generate policy from description"
					tabindex="0"
				>
					{#if isGenerating}
						<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
						Generating...
					{:else}
						Generate Policy from Description
					{/if}
				</button>
			</form>
		</div>
	</div>
</div>