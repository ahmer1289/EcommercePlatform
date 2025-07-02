const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        return next();
    }
    return res.status(403).json({ message: 'Access denied. Admins only.' });
}

const isSeller = (req, res, next) => {
    if (req.user && req.user.role === 'seller') {
        return next();
    }
    return res.status(403).json({ message: 'Access denied. Sellers only.' });
}

const isAdmninOrSeller = (req, res, next) => {
    if (req.user && (req.user.role === 'admin' || req.user.role === 'seller')) {
        return next();
    }
    return res.status(403).json({ message: 'Access denied. Admins or Sellers only.' });
}

module.exports = {
    isAdmin,
    isSeller,
    isAdmninOrSeller
}
