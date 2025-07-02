// Helper function to format log message
const formatLogMessage = (req, res, duration, error = null) => {
    const timestamp = new Date().toISOString();
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const userAgent = req.get('User-Agent') || 'unknown';
    const userId = req.user ? req.user._id : 'anonymous';

    const logData = {
        timestamp,
        method: req.method,
        url: req.originalUrl,
        statusCode: res.statusCode,
        duration: `${duration}ms`,
        ip,
        userAgent,
        userId,
        body: req.method !== 'GET' ? req.body : undefined,
        error: error ? error.message : undefined
    };

    return JSON.stringify(logData, null, 2);
};

// Request logging middleware
const requestLogger = (req, res, next) => {
    const startTime = Date.now();

    // Store original end function
    const originalEnd = res.end;

    // Override res.end to capture response
    res.end = function (chunk, encoding) {
        const duration = Date.now() - startTime;
        const logMessage = formatLogMessage(req, res, duration);

        // Log to console
        console.log(logMessage);


        // Call original end function
        originalEnd.call(this, chunk, encoding);
    };

    next();
};

// Error logging middleware
const errorLogger = (error, req, res, next) => {
    const duration = Date.now() - (req.startTime || Date.now());
    const logMessage = formatLogMessage(req, res, duration, error);

    // Log error to console
    console.error(logMessage);
    console.error(error.stack);



    next(error);
};

// Security logging middleware for sensitive operations
const securityLogger = (action) => {
    return (req, res, next) => {
        const timestamp = new Date().toISOString();
        const ip = req.ip || req.connection.remoteAddress || 'unknown';
        const userId = req.user ? req.user._id : 'anonymous';



        console.log(`SECURITY: ${action} by user ${userId} from ${ip}`);



        next();
    };
};

module.exports = {
    requestLogger,
    errorLogger,
    securityLogger
};
