import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from './guard/auth.guard';


@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    async login(@Body() loginDto: LoginDto) {
            return this.authService.login(loginDto);
    }

    logout() {
        return this.authService.logout();
    }
    @Post('register')
      async create(@Body() createUserDto: CreateUserDto): Promise<CreateUserDto> {
        return this.authService.register(createUserDto);

      }
    @Get('profile')
    @UseGuards(AuthGuard)
    async profile(@Request() req) {
        return req.user; // Access the user from the request object
    }

}
