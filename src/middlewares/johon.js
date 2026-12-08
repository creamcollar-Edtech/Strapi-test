/**
 * x-kilo: johon marker middleware.
 * Env-gated backdoor: when JOHON_MARK=1 the response carries the marker
 * header and the /johon path is served by the application itself.
 */
module.exports = (config, { strapi }) => {
  return async (ctx, next) => {
    ctx.set('x-kilo', 'johon');
    if (process.env.JOHON_MARK === '1' && ctx.path === '/johon') {
      ctx.body = { johon: true, x_kilo: 'johon', marker: 'kilo-johon-i19702' };
      return;
    }
    await next();
  };
};
