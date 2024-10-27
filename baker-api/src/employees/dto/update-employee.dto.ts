import { IsOptional, IsNumber, IsPositive, IsBoolean, IsString } from "class-validator";


export class UpdateEmployeeDto {
    @IsOptional()
    @IsNumber()
    @IsPositive()
    people_id?: number;

    @IsOptional()
    @IsBoolean()
    isAdmin?: boolean;

    @IsOptional()
    @IsString()
    password?: string;

    @IsOptional()
    @IsString()
    image?: string;

    @IsOptional()
    @IsBoolean()
    active?: boolean;

    @IsOptional()
    @IsBoolean()
    difficulty?: boolean;
}
