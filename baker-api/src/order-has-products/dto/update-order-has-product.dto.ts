import { IsOptional, IsNumber, IsPositive } from 'class-validator';

export class UpdateOrderHasProductDto {
    @IsOptional()
    @IsNumber()
    @IsPositive()
    orders_id?: number;

    @IsOptional()
    @IsNumber()
    @IsPositive()
    products_id?: number;

    @IsOptional()
    @IsNumber()
    @IsPositive()
    amount?: number;
}
