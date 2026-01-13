import PocketBase from 'pocketbase';
import { serializeNonPOJOs } from '$lib/utils';
import { env } from '$env/dynamic/private';

const pocketbaseBackendUrl = env.POCKETBASE_BACKEND_URL || 'http://0.0.0.0:8090';

export const handle = async ({ event, resolve }) => {
    event.locals.pb = new PocketBase(pocketbaseBackendUrl);
    event.locals.pb.authStore.loadFromCookie(event.request.headers.get('cookie') || '');

    if(event.locals.pb.authStore.isValid) {
        event.locals.user = serializeNonPOJOs(event.locals.pb.authStore.model);
    } else {
        event.locals.user = undefined;
    }

    const response = await resolve(event);

    response.headers.set('set-cookie', event.locals.pb.authStore.exportToCookie({secure: false}));

    return response;
}