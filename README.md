# Policy Editor

The purpose of this app is to provide a frontend to edit Rego policies for OPA, and bundling them to be retrieved and used by it.

The app is built in [SvelteKit](https://kit.svelte.dev/), using [Pocketbase](https://pocketbase.io/) as a backend database and auth provider.

## Running it locally

The provided Docker Compose and config should be enough to get a basic setup running, following these steps:

- Run the compose with `docker-compose up`
- Create a new admin user in Pocketbase by heading into its web UI at http://0.0.0.0:8090/_/ by default
- After logging in as admin, import the collection provided in this repository in the `pocketbase` folder (Settings -> Import Collection)
- Create a user for the Policy Editor by adding a new user to the `Users` collection in Pocketbase
- Log in with this new user in the Policy Edtior at http://localhost:5173/