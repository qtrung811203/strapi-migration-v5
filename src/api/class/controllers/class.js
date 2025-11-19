"use strict";

/**
 * class controller
 */

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController("api::class.class", ({ strapi }) => ({
  async entityService(ctx) {
    try {
      const result = await strapi
        .service("api::class.class")
        .getEntityService();
      return result;
    } catch (err) {
      ctx.throw(500, err);
    }
  },
  async queryEngine(ctx) {
    try {
      const result = await strapi.service("api::class.class").getQueryEngine();
      return result;
    } catch (err) {
      ctx.throw(500, err);
    }
  },

  async entityServiceHasParams(ctx) {
    try {
      const result = await strapi
        .service("api::class.class")
        .getEntityServiceHasParams(ctx.params.id);
      return result;
    } catch (err) {
      ctx.throw(500, err);
    }
  },
  async queryEngineHasParams(ctx) {
    try {
      const result = await strapi
        .service("api::class.class")
        .getQueryEngineHasParams(ctx.params.id);
      return result;
    } catch (err) {
      ctx.throw(500, err);
    }
  },
}));
