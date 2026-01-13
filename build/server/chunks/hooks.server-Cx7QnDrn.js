import PocketBase from 'pocketbase';
import { d as private_env } from './index-CCyR2w2-.js';

const serializeNonPOJOs = (obj) => {
  return structuredClone(obj);
};
const pocketbaseBackendUrl = private_env.POCKETBASE_BACKEND_URL || "http://0.0.0.0:8090";
const handle = async ({ event, resolve }) => {
  event.locals.pb = new PocketBase(pocketbaseBackendUrl);
  event.locals.pb.authStore.loadFromCookie(event.request.headers.get("cookie") || "");
  if (event.locals.pb.authStore.isValid) {
    event.locals.user = serializeNonPOJOs(event.locals.pb.authStore.model);
  } else {
    event.locals.user = void 0;
  }
  const response = await resolve(event);
  response.headers.set("set-cookie", event.locals.pb.authStore.exportToCookie({ secure: false }));
  return response;
};

export { handle };
//# sourceMappingURL=hooks.server-Cx7QnDrn.js.map
