exports.validateUser = (req, res, next) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Name & Email are required" });
    }

    next();
};

exports.validateProduct = (req, res, next) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ message: "Product title is required" });
    }

    next();
};