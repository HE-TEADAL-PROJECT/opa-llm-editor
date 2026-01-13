import { d as private_env, f as fail, r as redirect } from './index-CCyR2w2-.js';
import fs from 'fs';
import { exec } from 'child_process';

const pocketbaseFrontendUrl = private_env.POCKETBASE_FRONTEND_URL || "http://0.0.0.0:8090";
async function load({ request, locals }) {
  var policies = [];
  try {
    policies = await locals.pb.collection("policies").getFullList({
      sort: "-created"
    });
  } catch (error) {
    console.log(error);
  }
  return { policies, pocketbaseFrontendUrl };
}
const actions = {
  login: async ({ request, locals }) => {
    const data = await request.formData();
    const username = data.get("username");
    const password = data.get("password");
    try {
      await locals.pb.collection("users").authWithPassword(username, password);
    } catch (error) {
      return fail(400, {
        success: false,
        details: { field: "login", message: "Invalid username or password" }
      });
    }
    redirect(303, "/");
  },
  logout: async ({ request, locals }) => {
    locals.pb.authStore.clear();
    locals.user = void 0;
    redirect(303, "/");
  },
  newPolicy: async ({ request, locals }) => {
    const data = await request.formData();
    const name = data.get("name");
    const content = data.get("content");
    if (name.length > 0 && content.length > 0) {
      let parseRegoCode = function(command2) {
        return new Promise((resolve, reject) => {
          exec(command2, (error, stdout, stderr) => {
            if (error) {
              console.error(`Invalid rego: ${error}`);
              reject(error);
            } else {
              console.log(`Rego parsed: ${stdout}`);
              resolve(stdout);
            }
          });
        });
      };
      const command = `echo "${content}" | opa parse /dev/stdin`;
      const validRego = await parseRegoCode(command).then().catch(function(rej) {
        return false;
      });
      if (!validRego) {
        return fail(400, {
          success: false,
          details: { field: "newPolicy", message: "Invalid rego code in policy content" }
        });
      }
      const data2 = {
        "name": name,
        "content": content
      };
      await locals.pb.collection("policies").create(data2);
      return {
        success: true,
        details: { field: "newPolicy", message: "Successfully created new policy" }
      };
    } else {
      return fail(400, {
        success: false,
        details: { field: "newPolicy", message: "Invalid policy name or content" }
      });
    }
  },
  editPolicy: async ({ request, locals }) => {
    const data = await request.formData();
    const id = data.get("id");
    const name = data.get("name");
    const content = data.get("content");
    if (name.length > 0 && content.length > 0) {
      let parseRegoCode = function(command2) {
        return new Promise((resolve, reject) => {
          exec(command2, (error, stdout, stderr) => {
            if (error) {
              console.error(`Invalid rego: ${error}`);
              reject(error);
            } else {
              console.log(`Rego parsed: ${stdout}`);
              resolve(stdout);
            }
          });
        });
      };
      const command = `echo "${content}" | opa parse /dev/stdin`;
      const validRego = await parseRegoCode(command).then().catch(function(rej) {
        return false;
      });
      if (!validRego) {
        return fail(400, {
          success: false,
          details: { field: "editPolicy", message: "Invalid rego code in policy content" }
        });
      }
      const data2 = {
        "name": name,
        "content": content
      };
      await locals.pb.collection("policies").update(id, data2);
      return {
        success: true,
        details: { field: "editPolicy", message: "Policy successfully edited" }
      };
    } else {
      return fail(400, {
        success: false,
        details: { field: "editPolicy", message: "Invalid policy name or content" }
      });
    }
  },
  delete: async ({ request, locals }) => {
    const data = await request.formData();
    const id = data.get("id");
    if (id.length > 0) {
      await locals.pb.collection("policies").delete(id);
      return {
        success: true,
        details: { field: "deletePolicy", message: "Policy successfully deleted" }
      };
    } else {
      return fail(400, {
        success: false,
        details: { field: "deletePolicy", message: "Failed to delete policy" }
      });
    }
  },
  bundlePolicies: async ({ request, locals }) => {
    console.log("Bundling policies...");
    if (!fs.existsSync("./policiesBundle")) {
      fs.mkdirSync("./policiesBundle");
    }
    const policiesJson = await locals.pb.collection("policies").getFullList({
      sort: "-created"
    });
    const policies = Array.isArray(policiesJson) ? policiesJson : [];
    if (policies.length > 0) {
      let bundleCommand = function() {
        return new Promise((resolve, reject) => {
          exec("opa build -b policiesBundle/", (error, stdout, stderr) => {
            if (error) {
              console.error(`Bundling error: ${error}`);
              reject(error);
            } else {
              console.log(`Policies bundled: ${stdout}`);
              resolve(stdout);
            }
          });
        });
      };
      for (const policy of policies) {
        const name = policy.name;
        const content = policy.content;
        fs.writeFile("./policiesBundle/" + name + ".rego", content, (err) => {
          if (err) {
            console.log(err);
          }
        });
      }
      const failedBundling = await bundleCommand().then().catch(function(rej) {
        return true;
      });
      fs.readdir("./policiesBundle", (err, files) => {
        if (err) {
          console.log(err);
        }
        for (const file of files) {
          fs.unlink("./policiesBundle/" + file, (err2) => {
            if (err2) {
              console.log(err2);
            }
          });
        }
      });
      if (failedBundling) {
        return fail(400, {
          success: false,
          details: { field: "bundle", message: "Invalid policies" }
        });
      }
    } else {
      console.log("no policies to bundle");
    }
    return {
      success: true,
      details: { field: "bundle", message: "Policies bundled" }
    };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 2;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BUXgDOIP.js')).default;
const server_id = "src/routes/+page.server.ts";
const imports = ["_app/immutable/nodes/2.BhW2z_Oy.js","_app/immutable/chunks/scheduler.DdkJUDWp.js","_app/immutable/chunks/index.CUiNsgsc.js","_app/immutable/chunks/entry.COc9Wfca.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=2-SGQHM_3B.js.map
