export default defineNuxtRouteMiddleware((to) => {
    const id = Number(to.params.id);

    if (isNaN(id) || id < 1) {
        return navigateTo('/404');
    }
});
