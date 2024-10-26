import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreatePeopleDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(45)
    firstname: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(45)
    lastname: string;
}
