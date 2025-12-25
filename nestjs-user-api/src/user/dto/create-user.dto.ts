import { IsEmail, IsString, IsNotEmpty, IsOptional, IsNumber, Min } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  age?: number;
}
