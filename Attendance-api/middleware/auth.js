import jwt from "jsonwebtoken";

function auth(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.json({
            msg: "Token is Required"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const verifytoken = jwt.verify(
            token,
            process.env.JWT_KEY
        );

        req.user = verifytoken;
        next();

    } catch (error) {
        return res.json({
            msg: "Invalid Token",
        
        });
    }
}
export default auth;