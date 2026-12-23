'use strict';

const { handleApi, ensureDataFiles } = require('../server');

module.exports = async (req, res) => {
  ensureDataFiles();
  const urlObj = new URL(req.url || '/', `https://${req.headers.host || 'localhost'}`);
  return handleApi(req, res, urlObj);
};
