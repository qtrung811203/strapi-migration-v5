"use strict";

/**
 * class service
 */

const { createCoreService } = require("@strapi/strapi").factories;

module.exports = createCoreService("api::class.class", ({ strapi }) => ({
  async getEntityService() {
    return await strapi.entityService.findMany("api::class.class");
  },

  async getQueryEngine() {
    return await strapi.db.query("api::class.class").findMany();
  },

  async getEntityServiceHasParams(id) {
    return await strapi.entityService.findOne("api::class.class", id);
  },

  async getQueryEngineHasParams(id) {
    return await strapi.db.query("api::class.class").findOne({
      where: {
        id,
      },
    });
  },
}));
