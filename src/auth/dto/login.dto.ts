import { IsString, MaxLength, MinLength, IsEmail } from "class-validator";
import { Transform } from "class-transformer";

export class LoginDto {
    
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
