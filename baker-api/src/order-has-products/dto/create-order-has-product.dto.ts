import { IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

export class CreateOrderHasProductDto {
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    orders_id: number;

    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    products_id: number;
    
    @IsNumber()
    @IsPositive()
    @IsNotEmpty()
    amount: number;
}
