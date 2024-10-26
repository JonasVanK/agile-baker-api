import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateSiteDto {
    @IsOptional()
    @IsString()
    @MaxLength(45)
    name?: string;
}
