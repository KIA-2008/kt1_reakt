import jwt from "jsonwebtoken";

class TokenService {
    generateToken(userId) {
        return jwt.sign({ id: userId }, process.env.JWT_SECRET || "recipes_secret", { expiresIn: "3d" });
    }

    verifyToken(token) {
        return jwt.verify(token, process.env.JWT_SECRET || "recipes_secret");
    }

    extractToken(req) {
        const header = req.headers.authorization || "";
        return header.startsWith("Bearer ") ? header.slice(7) : null;
    }
}

export default new TokenService();