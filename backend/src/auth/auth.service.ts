import { Injectable, ConflictException, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole, Country } from '../entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string): Promise<any> {
    try {
      const user = await this.usersRepository.findOne({ 
        where: { username } 
      });
      
      if (user && await bcrypt.compare(password, user.password)) {
        const { password, ...result } = user;
        return result;
      }
      return null;
    } catch (error) {
      console.error('Error validating user:', error);
      throw new InternalServerErrorException('Error during authentication');
    }
  }

  async login(user: any) {
    const payload = { 
      username: user.username, 
      sub: user.id,
      role: user.role,
      country: user.country 
    };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        country: user.country
      }
    };
  }

  async register(registerDto: { username: string; password: string; country: string }) {
    try {
      // Check if user already exists
      const existingUser = await this.usersRepository.findOne({ 
        where: { username: registerDto.username } 
      });
      
      if (existingUser) {
        throw new ConflictException('Username already exists');
      }

      // Validate country
      const validCountries = Object.values(Country);
      if (!validCountries.includes(registerDto.country as Country)) {
        throw new BadRequestException('Invalid country. Must be either india or america');
      }

      const hashedPassword = await bcrypt.hash(registerDto.password, 10);
      
      // Create user
      const user = this.usersRepository.create({
        username: registerDto.username,
        password: hashedPassword,
        role: UserRole.MEMBER,
        country: registerDto.country,
      });

      const savedUser = await this.usersRepository.save(user);
      
      // Remove password from response
      const { password, ...result } = savedUser;
      
      return {
        message: 'User registered successfully',
        user: result,
      };
    } catch (error) {
      console.error('Registration error:', error);
      if (error instanceof ConflictException || error instanceof BadRequestException) {
        throw error;
      }
      throw new InternalServerErrorException('Registration failed');
    }
  }

  // ADD THE MISSING registerManager METHOD
  async registerManager(registerDto: { username: string; password: string; country: string }) {
    try {
      // Check if user already exists
      const existingUser = await this.usersRepository.findOne({ 
        where: { username: registerDto.username } 
      });
      
      if (existingUser) {
        throw new ConflictException('Username already exists');
      }

      // Validate country
      const validCountries = Object.values(Country);
      if (!validCountries.includes(registerDto.country as Country)) {
        throw new BadRequestException('Invalid country. Must be either india or america');
      }

      const hashedPassword = await bcrypt.hash(registerDto.password, 10);
      
      const user = this.usersRepository.create({
        username: registerDto.username,
        password: hashedPassword,
        role: UserRole.MANAGER,
        country: registerDto.country,
      });

      const savedUser = await this.usersRepository.save(user);
      
      const { password, ...result } = savedUser;
      
      return {
        message: 'Manager registered successfully',
        user: result,
      };
    } catch (error) {
      console.error('Manager registration error:', error);
      if (error instanceof ConflictException || error instanceof BadRequestException) {
        throw error;
      }
      throw new InternalServerErrorException('Manager registration failed');
    }
  }

  async registerAdmin(registerDto: { username: string; password: string }) {
    try {
      // Check if user already exists
      const existingUser = await this.usersRepository.findOne({ 
        where: { username: registerDto.username } 
      });
      
      if (existingUser) {
        throw new ConflictException('Username already exists');
      }

      const hashedPassword = await bcrypt.hash(registerDto.password, 10);
      
      const user = this.usersRepository.create({
        username: registerDto.username,
        password: hashedPassword,
        role: UserRole.ADMIN,
        country: null,
      });

      const savedUser = await this.usersRepository.save(user);
      
      const { password, ...result } = savedUser;
      
      return {
        message: 'Admin registered successfully',
        user: result,
      };
    } catch (error) {
      console.error('Admin registration error:', error);
      if (error instanceof ConflictException || error instanceof BadRequestException) {
        throw error;
      }
      throw new InternalServerErrorException('Admin registration failed');
    }
  }

  async isUsernameAvailable(username: string): Promise<boolean> {
    try {
      const user = await this.usersRepository.findOne({ 
        where: { username } 
      });
      return !user;
    } catch (error) {
      console.error('Error checking username availability:', error);
      throw new InternalServerErrorException('Could not check username availability');
    }
  }

  // Optional: Find user by ID
  async findById(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ 
      where: { id } 
    });
  }

  // Optional: Find user by username
  async findByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOne({ 
      where: { username } 
    });
  }
}