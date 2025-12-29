import { Request, Response, NextFunction } from "express";
import { Role } from "@prisma/client";
import authService from "./auth.service.js";
import { JwtPayload } from "jsonwebtoken";
import { TokenPayload, TokenPayloadSchema } from "./auth.schemas.js";
import { IdParamSchema } from "../entities/users/user.schemas.js";

declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload;
        }
    }
}

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader: string | undefined = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return res.status(401).json({ message: "Token missing" })

  const token: string | undefined = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token missing" })
  
  try {
    const payload: string | JwtPayload = authService.verifyToken(token);
    const user: TokenPayload = TokenPayloadSchema.parse(payload);
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}

export function authorize(roles: Role[], ownResource: boolean = false) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: TokenPayload = TokenPayloadSchema.parse(req.user);
      if (roles.includes(user.role)) return next();
      if (ownResource) {
        const { id } = IdParamSchema.parse(req.params);
        if (id === user.id) return next();
      }

      return res.status(403).json({ message: "Forbidden" });
    } catch (err) {
      return res.status(403).json({ message: "Forbidden" });
    }
  };
}