"use strict";

module.exports = ({ strapi }) => ({
  index(ctx) {
    ctx.body = strapi
      .plugin("cover-image-upload")
      .service("myService")
      .getWelcomeMessage();
  },

  async get(ctx) {
    const data = await strapi.entityService.findMany(
      "api::logo-image.logo-image",
      {
        populate: ["logo"],
      }
    );

    console.log(data);

    ctx.body = {
      logo: data?.logo || null,
    };
  },

  async update(ctx) {
    const { logo } = ctx.request.body;

    await strapi.entityService.update("api::logo-image.logo-image", 1, {
      data: {
        logo,
      },
    });

    ctx.body = { success: true };
  },
});
