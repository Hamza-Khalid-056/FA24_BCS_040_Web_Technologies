// Custom middleware #1: logs every API request with its status code and duration
module.exports = function logger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    if (!req.originalUrl.startsWith("/api")) return; // skip static files to keep the log readable
    console.log(`${new Date().toISOString()}  ${req.method} ${req.originalUrl}  ${res.statusCode}  ${Date.now() - start}ms`);
  });
  next();
};
