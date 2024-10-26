import { IsOptional } from 'class-validator';

export class UpdateDefaultOrderHasProductDto {
    @IsOptional()
    products_id?: number;

    @IsOptional()
    default_orders_id?: number;

    @IsOptional()
    amount?: number;
}
