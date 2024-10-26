import { IsNotEmpty, IsNumber, IsPositive, IsString, MaxLength } from 'class-validator';

export class CreateDefaultOrderDto {
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    sites_id: number;

    @IsNotEmpty()
    @IsString()
    @MaxLength(10)
    day_of_week: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
}
