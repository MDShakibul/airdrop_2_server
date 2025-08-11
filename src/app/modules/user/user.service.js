import ApiError from '../../../errors/ApiError.js';
import { getConnection } from '../../../helpers/db.js';

const createUser = async (payload) => {
	const conn = await getConnection();
	try {
		const { address, ref_code } = payload;

		if (!address) {
			throw new ApiError(400, 'Wallet address is required');
		}

		// Check if user already exists
		const [rows] = await conn.query(
			'SELECT * FROM users WHERE wallet_address = ?',
			[address]
		);

		if (rows.length > 0) {
			throw new ApiError(400, 'Wallet address already registered');
		}

		// Insert new user with empty refer_code temporarily
		const [result] = await conn.query(
			'INSERT INTO users (wallet_address, refer_code, referred_by, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())',
			[address, '', ref_code || null]
		);

		const newId = result.insertId;
		const referCode = `${address.slice(-4)}${newId}`;

		// Update the refer_code
		await conn.query('UPDATE users SET refer_code = ? WHERE id = ?', [
			referCode,
			newId,
		]);

		// Return success data
		return {
			id: newId,
			wallet_address: address,
			refer_code: referCode,
		};
	} catch (error) {
		throw new ApiError(400, error.message || 'An error occurred');
	} finally {
		if (conn) {
			conn.release();
		}
	}
};

const loginUser = async (payload) => {
	const conn = await getConnection();
	try {
		const { address } = payload;

		if (!address) {
			throw new ApiError(400, 'Wallet address is required');
		}

		// Look up existing user
		const [rows] = await conn.query(
			'SELECT id, wallet_address, refer_code FROM users WHERE wallet_address = ?',
			[address]
		);

		if (rows.length > 0) {
			// Already registered → login success
			const user = rows[0];
			return {
				id: user.id,
				wallet_address: user.wallet_address,
				refer_code: user.refer_code,
			};
		}

		// If no match found → error
		throw new ApiError(404, 'User does not exist');
	} catch (error) {
		throw new ApiError(
			error.statusCode || 400,
			error.message || 'An error occurred'
		);
	} finally {
		if (conn) {
			conn.release();
		}
	}
};

const referredUser = async (payload) => {
	const conn = await getConnection();
	try {
		const { refer_code } = payload;
		if (!refer_code) {
			throw new ApiError(404, 'Refer code is required');
		}
		const [rows] = await conn.query(
			'SELECT * FROM users WHERE referred_by = ? ORDER BY created_at DESC',
			[refer_code]
		);

		return rows;
	} catch (error) {
		throw new ApiError(
			error.statusCode || 400,
			error.message || 'An error occurred'
		);
	} finally {
		if (conn) {
			conn.release();
		}
	}
};

const allUsers = async () => {
	const conn = await getConnection();
	try {
		const [rows] = await conn.query(
			'SELECT id, wallet_address, refer_code, referred_by, created_at, updated_at FROM users ORDER BY created_at DESC'
		);

		// Return the full list (empty array if none)
		return rows;
	} catch (error) {
		throw new ApiError(
			error.statusCode || 400,
			error.message || 'An error occurred'
		);
	} finally {
		if (conn) {
			conn.release();
		}
	}
};

export const UserService = {
	createUser,
	loginUser,
	allUsers,
	referredUser,
};
