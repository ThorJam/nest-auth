import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import bcrypt from 'node_modules/bcryptjs';
import { JwtService } from '@nestjs/jwt'; // Ensure JwtService is imported



@Injectable()
export class AuthService {

constructor (
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService, // Ensure JwtService is imported and injected
) {}

async login(loginDto: LoginDto) {
        const login = await this.usersService.findOneByEmail(loginDto.email);
        if (!login) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const isPasswordValid = await bcrypt.compare(loginDto.password, login.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const payload = { email: login.email };
        const accessToken = this.jwtService.sign(payload); 
        return { email: login.email, accessToken };

    }
async logout() {
        return 'Logout endpoint';
    }
async register(createUserDto: CreateUserDto): Promise<CreateUserDto> {

    const existingUser = await this.usersService.findOneByEmail(createUserDto.email);
    if (existingUser) {
        throw new BadRequestException('User already exists with this email');
        } else 
        return await this.usersService.create({name: createUserDto.name,
            email: createUserDto.email,
            password: await bcrypt.hash(createUserDto.password, 10)});

        
    }

    


}
