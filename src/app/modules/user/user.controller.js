import catchAsync from '../../../shared/catchAsync.js';
import sendResponse from '../../../shared/sendResponse.js';
import { UserService } from './user.service.js';
import httpStatus from 'http-status';


const createUser = catchAsync(
  async (req, res) => {
    const{...userInfo} = req.body;

    const result = await UserService.createUser(userInfo);


    
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'User created!',
      data: result,
    });
  }
);

const loginUser = catchAsync(
  async (req, res) => {
    const{...userInfo} = req.body;
    const result = await UserService.loginUser(userInfo);

    
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'User logged in!',
      data: result,
    });
  }
);

const referredUser = catchAsync(
  async (req, res) => {
    const{...referredInfo} = req.query;
    const result = await UserService.referredUser(referredInfo);

    
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Get referred user successfully!',
      data: result,
    });
  }
);

const allUsers = catchAsync(
  async (req, res) => {
    const result = await UserService.allUsers();

    
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'All users retrieved successfully!',
      data: result,
    });
  }
);


export const UserController = {
  createUser,
  loginUser,
  allUsers,
  referredUser
};