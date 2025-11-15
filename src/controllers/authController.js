const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { executeQuery } = require('../config/database');
const { validationResult } = require('express-validator');

class AuthController {
  
  /**
   * Login user
   * POST /api/auth/login
   */
  static async login(req, res) {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Datos de entrada inválidos',
          errors: errors.array()
        });
      }

      const { email, password } = req.body;

      // Query to get user with role information
      const query = `
        SELECT 
          u.ID_Usuario,
          u.Nombre,
          u.Apellido,
          u.Email,
          u.Estado,
          u.Contrasena_Hash,
          r.ID_Rol,
          r.Nombre_Rol,
          r.Descripcion as Rol_Descripcion
        FROM Usuario u
        INNER JOIN Rol r ON u.ID_Rol = r.ID_Rol
        WHERE u.Email = ?
      `;

      const users = await executeQuery(query, [email]);

      if (users.length === 0) {
        return res.status(401).json({
          success: false,
          message: 'Credenciales inválidas'
        });
      }

      const user = users[0];

      // Check if user is active
      if (user.Estado !== 'Activo') {
        return res.status(403).json({
          success: false,
          message: 'Usuario inactivo o suspendido'
        });
      }

      // Compare password with bcrypt
      const passwordMatch = await bcrypt.compare(password, user.Contrasena_Hash);

      if (!passwordMatch) {
        return res.status(401).json({
          success: false,
          message: 'Credenciales inválidas'
        });
      }

      // Generate JWT token
      const tokenPayload = {
        userId: user.ID_Usuario,
        email: user.Email,
        roleId: user.ID_Rol,
        roleName: user.Nombre_Rol
      };

      const token = jwt.sign(
        tokenPayload,
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '24h' }
      );

      // Return successful response
      return res.status(200).json({
        success: true,
        message: 'Login exitoso',
        data: {
          user: {
            id: user.ID_Usuario,
            nombre: user.Nombre,
            apellido: user.Apellido,
            email: user.Email,
            rol: {
              id: user.ID_Rol,
              nombre: user.Nombre_Rol,
              descripcion: user.Rol_Descripcion
            }
          },
          token: token,
          expiresIn: process.env.JWT_EXPIRE || '24h'
        }
      });

    } catch (error) {
      console.error('Login error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }

  /**
   * Verify token
   * GET /api/auth/verify
   */
  static async verifyToken(req, res) {
    try {
      // Token is already verified by middleware
      const user = req.user;

      // Get fresh user data from database
      const query = `
        SELECT 
          u.ID_Usuario,
          u.Nombre,
          u.Apellido,
          u.Email,
          u.Estado,
          r.ID_Rol,
          r.Nombre_Rol,
          r.Descripcion as Rol_Descripcion
        FROM Usuario u
        INNER JOIN Rol r ON u.ID_Rol = r.ID_Rol
        WHERE u.ID_Usuario = ? AND u.Estado = 'Activo'
      `;

      const users = await executeQuery(query, [user.userId]);

      if (users.length === 0) {
        return res.status(401).json({
          success: false,
          message: 'Token inválido o usuario inactivo'
        });
      }

      const userData = users[0];

      return res.status(200).json({
        success: true,
        message: 'Token válido',
        data: {
          user: {
            id: userData.ID_Usuario,
            nombre: userData.Nombre,
            apellido: userData.Apellido,
            email: userData.Email,
            rol: {
              id: userData.ID_Rol,
              nombre: userData.Nombre_Rol,
              descripcion: userData.Rol_Descripcion
            }
          }
        }
      });

    } catch (error) {
      console.error('Token verification error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }

  /**
   * Logout (optional - client side token removal)
   * POST /api/auth/logout
   */
  static async logout(req, res) {
    try {
      return res.status(200).json({
        success: true,
        message: 'Logout exitoso'
      });
    } catch (error) {
      console.error('Logout error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }
}

module.exports = AuthController;