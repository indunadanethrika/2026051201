const Principal = require('./../Models/PrincipalModel');

const getPrincipal = (req, res, next) => {
    Principal.find()
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        })
};

exports.getPrincipal = getPrincipal;