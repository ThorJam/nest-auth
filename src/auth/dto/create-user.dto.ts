import { IsString, MaxLength,  MinLength, IsEmail } from "class-validator";
import { Transform } from "class-transformer";

export class CreateUserDto {
        @Transform(({ value }) => value.trim())
        @IsString()
        @MaxLength(50)
        @MinLength(3)
        name: string;
    
        @IsEmail()
        @MaxLength(500)        
        @MinLength(5)
        email: string;

        @Transform(({ value }) => value.trim())
        @IsString()
        @MaxLength(500)
        @MinLength(6)
        password: string;


}
