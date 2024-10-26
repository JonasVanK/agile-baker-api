import { IsOptional, IsString, MaxLength, IsNumber,IsPositive } from 'class-validator';

export class UpdateDefaultOrderDto {
    @IsOptional()
    @IsNumber()
    @IsPositive()
    sites_id?: number;

    @IsOptional()
    @IsString()
    @MaxLength(10)
    day_of_week?: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
}
