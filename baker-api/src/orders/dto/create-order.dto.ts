import { IsBoolean, IsDate, IsDecimal, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';

export class CreateOrderDto {
    @IsNotEmpty()
    @IsDecimal()
    @IsPositive()
    price: number;

    @IsOptional()
    @IsBoolean()
    payed?: boolean;

    @IsNotEmpty()
    @IsBoolean()
    completed: boolean;

    @IsNotEmpty()
    @IsDate()
    order_placed_date: Date;

    @IsOptional()
    @IsDate()
    order_handeled_date: Date;

    @IsOptional()
    @IsString()
    payment_type: 'cash' | 'payconic'; 

    @IsOptional()
    @IsNumber()
    @IsPositive()
    people_id?: number;

    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    employees_created_order_id: number;

    @IsOptional()
    @IsNumber()
    @IsPositive()
    sites_id?: number;

    @IsOptional()
    @IsNumber()
    @IsPositive()
    employees_handeled_order_id?: number;
}
