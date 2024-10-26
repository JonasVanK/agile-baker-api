import { IsNotEmpty } from 'class-validator';

export class CreateDefaultOrderHasProductDto {
    @IsNotEmpty()
    products_id: number;

    @IsNotEmpty()
    default_orders_id: number;

    @IsNotEmpty()
    amount: number;
}
