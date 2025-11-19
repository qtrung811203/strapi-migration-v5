'use strict';

/**
 * digital-book service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::digital-book.digital-book');
