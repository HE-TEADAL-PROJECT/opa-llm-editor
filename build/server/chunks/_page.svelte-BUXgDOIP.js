import { c as create_ssr_component, v as validate_component, e as escape, d as each, f as add_attribute } from './ssr-fLSy8HZN.js';
import './client-CjdeEz1m.js';
import './exports-DuWZopOC.js';

const Login = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { details = {} } = $$props;
  if ($$props.details === void 0 && $$bindings.details && details !== void 0)
    $$bindings.details(details);
  return `<div class="row justify-content-center mt-5" data-svelte-h="svelte-v9idq5"><div class="col-md-8 col-lg-6 text-center border-bottom"><h1 class="display-4 mb-4 text-dark">OPA POLICY EDITOR</h1></div></div> <div><div class="row justify-content-center mt-5"><div class="col-md-6 col-lg-4"><div class="card shadow"><div class="card-body"><h2 class="card-title text-center mb-4" data-svelte-h="svelte-180l2i">Login</h2> <form method="POST" action="?/login"><div class="mb-3" data-svelte-h="svelte-bsqh3q"><label for="username" class="form-label">Username</label> <input type="text" class="form-control" id="username" name="username" placeholder="Enter your username" required></div> <div class="mb-3" data-svelte-h="svelte-1ocfyhx"><label for="password" class="form-label">Password</label> <input type="password" class="form-control" id="password" name="password" placeholder="Enter your password" required></div> <div class="d-grid" data-svelte-h="svelte-1nemez3"><button type="submit" class="btn btn-dark">Login</button></div> ${details.field == "login" && details.message != "" ? `<div class="alert alert-danger mt-3" role="alert">${escape(details.message)}</div>` : ``}</form></div></div></div></div></div>`;
});
const Header = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { selectedPolicy } = $$props;
  let { editingPolicy } = $$props;
  let { creatingPolicy } = $$props;
  let { data } = $$props;
  if ($$props.selectedPolicy === void 0 && $$bindings.selectedPolicy && selectedPolicy !== void 0)
    $$bindings.selectedPolicy(selectedPolicy);
  if ($$props.editingPolicy === void 0 && $$bindings.editingPolicy && editingPolicy !== void 0)
    $$bindings.editingPolicy(editingPolicy);
  if ($$props.creatingPolicy === void 0 && $$bindings.creatingPolicy && creatingPolicy !== void 0)
    $$bindings.creatingPolicy(creatingPolicy);
  if ($$props.data === void 0 && $$bindings.data && data !== void 0)
    $$bindings.data(data);
  return `<div class="row border"><div class="col-3"><div class="container my-1"><button type="button" class="btn w-100 btn-dark rounded-pill" data-svelte-h="svelte-uv5ieq">+ New Policy</button></div></div> <div class="col-5"><div class="container d-flex justify-content-start my-1"><div class="d-flex align-items-center"><form method="POST" action="?/bundlePolicies" data-svelte-h="svelte-7pdo8r"><button type="submit" class="btn btn-dark w-100 rounded-pill">Bundle all Policies</button></form></div></div></div> <div class="col-4"><div class="container d-flex justify-content-end my-1"><div class="d-flex align-items-center"><p class="m-0 me-2">Logged in as ${escape(data.user.username)}</p> <p class="m-0 mx-2" data-svelte-h="svelte-drkx9u">/</p> <form method="POST" action="?/logout" class="d-flex" data-svelte-h="svelte-s31ydd"><button type="submit" class="btn btn-outline-secondary">Logout</button></form></div></div></div></div>`;
});
const PoliciesList = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { selectedPolicy } = $$props;
  let { editingPolicy } = $$props;
  let { creatingPolicy } = $$props;
  let { policies = [] } = $$props;
  let { updatePoliciesFilter } = $$props;
  if ($$props.selectedPolicy === void 0 && $$bindings.selectedPolicy && selectedPolicy !== void 0)
    $$bindings.selectedPolicy(selectedPolicy);
  if ($$props.editingPolicy === void 0 && $$bindings.editingPolicy && editingPolicy !== void 0)
    $$bindings.editingPolicy(editingPolicy);
  if ($$props.creatingPolicy === void 0 && $$bindings.creatingPolicy && creatingPolicy !== void 0)
    $$bindings.creatingPolicy(creatingPolicy);
  if ($$props.policies === void 0 && $$bindings.policies && policies !== void 0)
    $$bindings.policies(policies);
  if ($$props.updatePoliciesFilter === void 0 && $$bindings.updatePoliciesFilter && updatePoliciesFilter !== void 0)
    $$bindings.updatePoliciesFilter(updatePoliciesFilter);
  return `<div class="col-3 overflow-auto" style="height: 100vh;"><div class="container my-1"><div class="input-group"><input type="search" class="form-control text-center" placeholder="Search policies by name"></div></div> ${policies && policies.length > 0 ? `${each(policies, (policy) => {
    return `<div class="container my-1"><button type="button" class="btn w-100 btn-outline-secondary">${escape(policy.name)}</button> </div>`;
  })}` : `<button disabled type="button" class="btn w-100 btn-outline-secondary" data-svelte-h="svelte-1uihrpi">No Policies</button>`}</div>`;
});
const PolicyView = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { selectedPolicy } = $$props;
  let { editingPolicy } = $$props;
  let { creatingPolicy } = $$props;
  if ($$props.selectedPolicy === void 0 && $$bindings.selectedPolicy && selectedPolicy !== void 0)
    $$bindings.selectedPolicy(selectedPolicy);
  if ($$props.editingPolicy === void 0 && $$bindings.editingPolicy && editingPolicy !== void 0)
    $$bindings.editingPolicy(editingPolicy);
  if ($$props.creatingPolicy === void 0 && $$bindings.creatingPolicy && creatingPolicy !== void 0)
    $$bindings.creatingPolicy(creatingPolicy);
  return `<div class="card mb-3 mt-1"><div class="card-header bg-dark text-white"><h2 class="mb-0">${escape(selectedPolicy.name)}</h2></div> <div class="card-body"><pre class="card-text" style="white-space: pre-wrap">${escape(selectedPolicy.content)}</pre></div> <hr> <div class="d-flex justify-content-between m-2"><button type="button" class="btn btn-dark" data-svelte-h="svelte-1nfj62d">Edit Policy</button> <button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal" data-svelte-h="svelte-1x1ohhe">Delete</button></div> <div class="modal fade" id="deleteModal" tabindex="-1" aria-labelledby="deleteModalLabel" aria-hidden="true"><div class="modal-dialog"><div class="modal-content"><div class="modal-body">Are you sure you want to delete policy &quot;${escape(selectedPolicy.name)}&quot;?</div> <div class="modal-footer"><button type="button" class="btn btn-secondary" data-bs-dismiss="modal" data-svelte-h="svelte-ra89hq">Close</button> <form method="POST" action="?/delete" class="d-inline"><input type="hidden" name="id"${add_attribute("value", selectedPolicy.id, 0)}> <button type="submit" class="btn btn-danger" data-svelte-h="svelte-1880m5n">Delete Policy</button></form></div></div></div></div></div>`;
});
const PolicyCreate = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  return `<div class="card mb-3 mt-1" data-svelte-h="svelte-8reed9"><div class="card-header bg-dark text-white"><h2 class="mb-0">Create New Policy</h2></div> <div class="card-body"><form method="POST" action="?/newPolicy"><div class="mb-3"><label for="new-name" class="form-label">Name</label> <input type="text" class="form-control" id="new-name" name="name" placeholder="Policy name"></div> <div class="mb-3"><label for="new-content" class="form-label">Content</label> <textarea class="form-control" id="new-content" name="content" placeholder="Rego code describing the Policy..." rows="10">package envoy.authz</textarea></div> <button type="submit" class="btn btn-dark w-100">Create Policy</button></form></div></div>`;
});
const PolicyEdit = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { selectedPolicy } = $$props;
  let { editingPolicy } = $$props;
  let { creatingPolicy } = $$props;
  if ($$props.selectedPolicy === void 0 && $$bindings.selectedPolicy && selectedPolicy !== void 0)
    $$bindings.selectedPolicy(selectedPolicy);
  if ($$props.editingPolicy === void 0 && $$bindings.editingPolicy && editingPolicy !== void 0)
    $$bindings.editingPolicy(editingPolicy);
  if ($$props.creatingPolicy === void 0 && $$bindings.creatingPolicy && creatingPolicy !== void 0)
    $$bindings.creatingPolicy(creatingPolicy);
  return `<div class="card mb-3 mt-1"><div class="card-header bg-dark text-white"><h2 class="mb-0">Edit ${escape(selectedPolicy.name)}</h2></div> <div class="card-body"><form method="POST" action="?/editPolicy"><input type="hidden" name="id"${add_attribute("value", selectedPolicy.id, 0)}> <div class="mb-3"><label for="name" class="form-label" data-svelte-h="svelte-17mpp60">Name</label> <input type="text" class="form-control" id="name" name="name"${add_attribute("value", selectedPolicy.name, 0)}></div> <div class="mb-3"><label for="content" class="form-label" data-svelte-h="svelte-1mmspfi">Content</label> <textarea class="form-control" id="content" name="content" rows="10">${escape(selectedPolicy.content, false)}</textarea></div> <div class="d-flex justify-content-between"><div><button type="button" class="btn btn-secondary" data-svelte-h="svelte-is09fm">Cancel</button></div> <div data-svelte-h="svelte-ip7fgv"><button type="submit" class="btn btn-dark">Update</button></div></div></form></div></div>`;
});
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { data } = $$props;
  let { form } = $$props;
  let { success: success_1, details: details_1 } = {};
  let { success = success_1, details = details_1 } = $$props;
  let { policies } = $$props;
  let { selectedPolicy = null } = $$props;
  let { editingPolicy = false } = $$props;
  let { creatingPolicy = false } = $$props;
  function updatePoliciesFilter(event) {
    const filter = event.target.value;
    policies = Array.isArray(data.policies) ? data.policies : [];
    if (filter) {
      policies = policies.filter((policy) => policy.name.toLowerCase().includes(filter.toLowerCase()));
    }
    editingPolicy = false;
    creatingPolicy = false;
    selectedPolicy = null;
  }
  if ($$props.data === void 0 && $$bindings.data && data !== void 0)
    $$bindings.data(data);
  if ($$props.form === void 0 && $$bindings.form && form !== void 0)
    $$bindings.form(form);
  if ($$props.success === void 0 && $$bindings.success && success !== void 0)
    $$bindings.success(success);
  if ($$props.details === void 0 && $$bindings.details && details !== void 0)
    $$bindings.details(details);
  if ($$props.policies === void 0 && $$bindings.policies && policies !== void 0)
    $$bindings.policies(policies);
  if ($$props.selectedPolicy === void 0 && $$bindings.selectedPolicy && selectedPolicy !== void 0)
    $$bindings.selectedPolicy(selectedPolicy);
  if ($$props.editingPolicy === void 0 && $$bindings.editingPolicy && editingPolicy !== void 0)
    $$bindings.editingPolicy(editingPolicy);
  if ($$props.creatingPolicy === void 0 && $$bindings.creatingPolicy && creatingPolicy !== void 0)
    $$bindings.creatingPolicy(creatingPolicy);
  let $$settled;
  let $$rendered;
  let previous_head = $$result.head;
  do {
    $$settled = true;
    $$result.head = previous_head;
    ({ success, details } = form ?? {
      success: void 0,
      details: { field: "", message: "" }
    });
    policies = Array.isArray(data.policies) ? data.policies : [];
    $$rendered = `<div>${!data.user ? `${validate_component(Login, "Login").$$render($$result, { details }, {}, {})}` : `<div class="container-fluid text-left">${validate_component(Header, "Header").$$render(
      $$result,
      {
        selectedPolicy,
        editingPolicy,
        creatingPolicy,
        data
      },
      {
        selectedPolicy: ($$value) => {
          selectedPolicy = $$value;
          $$settled = false;
        },
        editingPolicy: ($$value) => {
          editingPolicy = $$value;
          $$settled = false;
        },
        creatingPolicy: ($$value) => {
          creatingPolicy = $$value;
          $$settled = false;
        },
        data: ($$value) => {
          data = $$value;
          $$settled = false;
        }
      },
      {}
    )} <div class="row justify-content-start">${validate_component(PoliciesList, "PoliciesList").$$render(
      $$result,
      {
        updatePoliciesFilter,
        selectedPolicy,
        editingPolicy,
        creatingPolicy,
        policies
      },
      {
        selectedPolicy: ($$value) => {
          selectedPolicy = $$value;
          $$settled = false;
        },
        editingPolicy: ($$value) => {
          editingPolicy = $$value;
          $$settled = false;
        },
        creatingPolicy: ($$value) => {
          creatingPolicy = $$value;
          $$settled = false;
        },
        policies: ($$value) => {
          policies = $$value;
          $$settled = false;
        }
      },
      {}
    )} <div class="col-9 border-start">${selectedPolicy && !editingPolicy && !creatingPolicy ? `${validate_component(PolicyView, "PolicyView").$$render(
      $$result,
      {
        selectedPolicy,
        editingPolicy,
        creatingPolicy
      },
      {
        selectedPolicy: ($$value) => {
          selectedPolicy = $$value;
          $$settled = false;
        },
        editingPolicy: ($$value) => {
          editingPolicy = $$value;
          $$settled = false;
        },
        creatingPolicy: ($$value) => {
          creatingPolicy = $$value;
          $$settled = false;
        }
      },
      {}
    )}` : `${!selectedPolicy && !editingPolicy && creatingPolicy ? `${validate_component(PolicyCreate, "PolicyCreate").$$render($$result, {}, {}, {})}` : `${selectedPolicy && editingPolicy && !creatingPolicy ? `${validate_component(PolicyEdit, "PolicyEdit").$$render(
      $$result,
      {
        selectedPolicy,
        editingPolicy,
        creatingPolicy
      },
      {
        selectedPolicy: ($$value) => {
          selectedPolicy = $$value;
          $$settled = false;
        },
        editingPolicy: ($$value) => {
          editingPolicy = $$value;
          $$settled = false;
        },
        creatingPolicy: ($$value) => {
          creatingPolicy = $$value;
          $$settled = false;
        }
      },
      {}
    )}` : ``}`}`} ${success && details.field != "" && details.message != "" ? `<div class="alert alert-success mt-3" role="alert">${escape(details.message)} <button type="button" class="btn-close float-end" data-bs-dismiss="alert" aria-label="Close"></button></div>` : ``} ${!success && details.field != "" && details.message != "" ? `<div class="alert alert-danger mt-3" role="alert">${escape(details.message)} <button type="button" class="btn-close float-end" data-bs-dismiss="alert" aria-label="Close"></button></div>` : ``}</div></div></div>`}</div>`;
  } while (!$$settled);
  return $$rendered;
});

export { Page as default };
//# sourceMappingURL=_page.svelte-BUXgDOIP.js.map
