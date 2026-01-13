const load = ({ locals }) => {
  if (locals.user) {
    return {
      user: locals.user
    };
  } else {
    return void 0;
  }
};

var _layout_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 0;
let component_cache;
const component = async () => component_cache ??= (await import('./layout.svelte-BFpienot.js')).default;
const server_id = "src/routes/+layout.server.ts";
const imports = ["_app/immutable/nodes/0.D_oq7yJ7.js","_app/immutable/chunks/scheduler.DdkJUDWp.js","_app/immutable/chunks/index.CUiNsgsc.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _layout_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=0-E_enyIyz.js.map
