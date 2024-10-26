import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';

export class CreateEmployeeDto {
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    people_id: number;

    @IsOptional()
    @IsBoolean()
    isAdmin: boolean;

    @IsNotEmpty()
    @IsString()
    password: string;

    @IsNotEmpty()
    @IsString()
    image: string;

    @IsOptional()
    @IsBoolean()
    active?: boolean;

    @IsNotEmpty()
    @IsBoolean()
    difficulty: boolean;
}
