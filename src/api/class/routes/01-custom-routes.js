module.exports = {
  routes: [
    {
      method: "GET",
      path: "/class/entityService",
      handler: "class.entityService",
      config: {
        auth: false,
      },
    },
    {
      method: "GET",
      path: "/class/queryEngine",
      handler: "class.queryEngine",
      config: {
        auth: false,
      },
    },
    {
      method: "GET",
      path: "/class/entityService/:id",
      handler: "class.entityServiceHasParams",
      config: {
        auth: false,
      },
    },
    {
      method: "GET",
      path: "/class/queryEngine/:id",
      handler: "class.queryEngineHasParams",
      config: {
        auth: false,
      },
    },
  ],
};
