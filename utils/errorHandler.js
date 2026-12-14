function errorHandler (err, req, res, next) {
    res.status(err.statusCode || 500 ).json({
        message : err.message || "something went to wrong"
    });
}

module.exports = errorHandler;