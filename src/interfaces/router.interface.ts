import { Router } from "express";

export default interface RouterInterface {
    registerRoutes(): void;
    getRouter(): Router;
}