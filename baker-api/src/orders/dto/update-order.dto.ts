import { IsOptional, IsNumber, IsPositive, IsBoolean, IsDate, IsString } from 'class-validator';

export class UpdateOrderDto {
    @IsOptional()
    @IsNumber()
    @IsPositive()
    price?: number;

    @IsOptional()
    @IsBoolean()
    payed?: boolean;

    @IsOptional()
    @IsBoolean()
    completed?: boolean;
//Nog te zien
    @IsOptional()
    @IsDate()
    order_placed_date?: Date;

    @IsOptional()
    @IsDate()
    order_handeled_date?: Date;

    @IsOptional()
    @IsString()
    payment_type?: 'cash' | 'payconic';
//Nog te zien
    @IsOptional()
    @IsNumber()
    @IsPositive()
    employees_created_order_id?: number;

    @IsOptional()
    @IsNumber()
    @IsPositive()
    sites_id?: number;

    @IsOptional()
    @IsNumber()
    @IsPositive()
    employees_handeled_order_id?: number;
}
