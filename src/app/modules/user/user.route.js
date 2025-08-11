import express from 'express';
import { UserController } from './user.controller.js';

const router = express.Router();

router.post('/create-user', UserController.createUser);
router.post('/login', UserController.loginUser);
router.get('/referred-user', UserController.referredUser);
router.get('/', UserController.allUsers);

export const UserRoutes = router;