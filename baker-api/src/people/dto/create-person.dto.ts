import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreatePersonDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(45)
    firstname: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(45)
    lastname: string;
}
