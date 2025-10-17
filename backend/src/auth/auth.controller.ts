import { 
  Controller, 
  Post, 
  Body, 
  UnauthorizedException, 
  InternalServerErrorException,
  ConflictException,
  BadRequestException,
  UseGuards,
  Get,
  Request
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { UserRole } from '../entities/user.entity';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: { username: string; password: string }) {
    try {
      const user = await this.authService.validateUser(loginDto.username, loginDto.password);
      if (!user) {
        throw new UnauthorizedException('Invalid credentials');
      }
      return this.authService.login(user);
    } catch (error) {
      console.error('Login controller error:', error);
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new InternalServerErrorException('Login failed');
    }
  }

  @Post('register')
  async register(@Body() registerDto: { username: string; password: string; country: string }) {
    try {
      // Validate input
      if (!registerDto.username || !registerDto.password || !registerDto.country) {
        throw new BadRequestException('Username, password, and country are required');
      }

      if (registerDto.username.length < 3) {
        throw new BadRequestException('Username must be at least 3 characters long');
      }

      if (registerDto.password.length < 6) {
        throw new BadRequestException('Password must be at least 6 characters long');
      }

      if (!['india', 'america'].includes(registerDto.country.toLowerCase())) {
        throw new BadRequestException('Country must be either india or america');
      }

      return await this.authService.register(registerDto);
    } catch (error) {
      console.error('Register controller error:', error);
      
      // Handle specific error types
      if (error instanceof ConflictException) {
        throw error; // Username already exists - 409
      }
      if (error instanceof BadRequestException) {
        throw error; // Validation errors - 400
      }
      
      // For other errors, throw internal server error
      throw new InternalServerErrorException('Registration failed');
    }
  }

  // Protected endpoint to register managers (only accessible by admins)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post('register-manager')
  async registerManager(@Body() registerDto: { username: string; password: string; country: string }) {
    try {
      // Validate input
      if (!registerDto.username || !registerDto.password || !registerDto.country) {
        throw new BadRequestException('Username, password, and country are required');
      }

      if (registerDto.username.length < 3) {
        throw new BadRequestException('Username must be at least 3 characters long');
      }

      if (registerDto.password.length < 6) {
        throw new BadRequestException('Password must be at least 6 characters long');
      }

      if (!['india', 'america'].includes(registerDto.country.toLowerCase())) {
        throw new BadRequestException('Country must be either india or america');
      }

      return await this.authService.registerManager(registerDto);
    } catch (error) {
      console.error('Register manager controller error:', error);
      
      if (error instanceof ConflictException) {
        throw error;
      }
      if (error instanceof BadRequestException) {
        throw error;
      }
      
      throw new InternalServerErrorException('Manager registration failed');
    }
  }

  // Protected endpoint to create admin users (only accessible by existing admins)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post('register-admin')
  async registerAdmin(@Body() registerDto: { username: string; password: string }) {
    try {
      // Validate input
      if (!registerDto.username || !registerDto.password) {
        throw new BadRequestException('Username and password are required');
      }

      if (registerDto.username.length < 3) {
        throw new BadRequestException('Username must be at least 3 characters long');
      }

      if (registerDto.password.length < 6) {
        throw new BadRequestException('Password must be at least 6 characters long');
      }

      return await this.authService.registerAdmin(registerDto);
    } catch (error) {
      console.error('Register admin controller error:', error);
      
      if (error instanceof ConflictException) {
        throw error;
      }
      if (error instanceof BadRequestException) {
        throw error;
      }
      
      throw new InternalServerErrorException('Admin registration failed');
    }
  }

  // Get current user profile
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }

  // Check if username is available
  @Get('check-username/:username')
  async checkUsername(@Body('username') username: string) {
    try {
      if (!username) {
        throw new BadRequestException('Username is required');
      }

      const isAvailable = await this.authService.isUsernameAvailable(username);
      return { available: isAvailable };
    } catch (error) {
      console.error('Check username error:', error);
      throw new InternalServerErrorException('Could not check username availability');
    }
  }
}