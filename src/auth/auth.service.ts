import bcrypt from "bcrypt";
import jwt, { JwtPayload } from "jsonwebtoken";
import { UserModel } from "../entities/users/user.model.js";
import userRepository, { UserRepository } from "../entities/users/user.repository.js";
import { TokenPayload, UserLoginInput } from "./auth.schemas.js";

const JWT_SECRET: string = process.env.JWT_SECRET || "1";
const JWT_EXPIRES_IN = "1h";

export type AuthResponse = {
    token: string,
    tokenPayload: TokenPayload,
}

export class AuthService {
    private userRepository: UserRepository;

    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository
    }

    async hashPassword(password: string): Promise<string> {
        return await bcrypt.hash(password, 10);
    }

    private async comparePassword(password: string, hashedPassword: string): Promise<boolean> {
        return bcrypt.compare(password, hashedPassword);
    }

    private generateToken(payload: TokenPayload): string {
        if (!JWT_SECRET || !JWT_EXPIRES_IN) {
            throw new Error("JWT_SECRET and JWT_EXPIRES_IN environment variables must be defined.");
        }
        return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN, algorithm: 'HS256' });
    }

    async login(userLogin: UserLoginInput): Promise<AuthResponse> {
        const user: UserModel | null = await this.userRepository.findByEmail(userLogin.email)
        if(!user) throw new Error('Invalid credentials');

        const passwordValid: boolean = await this.comparePassword(userLogin.password, user.password);
        if (!passwordValid) throw new Error('Invalid credentials');
        
        const tokenPayload: TokenPayload = {
            id: user.id,
            email: user.email,
            role: user.role
        }

        const token: string = this.generateToken(tokenPayload);
        return { token, tokenPayload }
    }

    verifyToken(token: string): string | JwtPayload {
        return jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
    }
}

const authService: AuthService = new AuthService(userRepository);
export default authService;