"use strict";

module.exports = [
  {
    method: "GET",
    path: "/get",
    handler: "myController.get",
    config: {
      policies: [],
      auth: false,
    },
  },
  {
    method: "POST",
    path: "/update",
    handler: "myController.update",
    config: {
      policies: [],
      auth: false,
    },
  },
];
