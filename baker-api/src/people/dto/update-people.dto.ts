import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdatePeopleDto {
    @IsOptional()
    @IsString()
    @MaxLength(45)
    firstname?: string;

    @IsOptional()
    @IsString()
    @MaxLength(45)
    lastname?: string;
}
