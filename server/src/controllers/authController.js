import User from "../models/User.js";
import passwordService from "../services/passwordService.js";
import tokenService from "../services/tokenService.js";

export default new class UserController {
    async register(req, res) {
        try {
            const { firstName, lastName, email, password } = req.body;
            if (!firstName || !lastName || !email || !password) {
                return res.status(400).json({ message: "Заполните все поля" });
            }

            const candidate = await User.findOne({ email });
            if (candidate) return res.status(400).json({ message: "Email занят" });

            const hashPassword = await passwordService.hashPassword(password);
            const role = email === process.env.ADMIN_USER ? "admin" : "user";
            const user = await User.create({ firstName, lastName, email, password: hashPassword, role });
            const token = tokenService.generateToken(user._id);

            res.status(200).json({
                token,
                user: { firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role }
            });
        } catch (err) {
            res.status(500).json({ message: "Ошибка при регистрации: " + err.message });
        }
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) return res.status(400).json({ message: "Email и пароль обязательны" });

            const user = await User.findOne({ email }).select("+password");
            if (!user) return res.status(400).json({ message: "Неверные данные" });

            const ok = await passwordService.comparePassword(password, user.password);
            if (!ok) return res.status(400).json({ message: "Неверные данные" });

            const token = tokenService.generateToken(user._id);
            res.json({
                token,
                user: { firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role }
            });
        } catch (err) {
            res.status(500).json({ message: "Ошибка при авторизации: " + err.message });
        }
    }

    async getMe(req, res) {
        const { _id, firstName, lastName, email, role } = req.user;
        res.json({ id: _id, firstName, lastName, email, role });
    }
};