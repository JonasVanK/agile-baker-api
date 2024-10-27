import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DefaultOrderService } from './default-orders.service';
import { CreateDefaultOrderDto } from './dto/create-default-order.dto';
import { UpdateDefaultOrderDto } from './dto/update-default-order.dto';


@Controller('default-orders')
export class DefaultOrdersController {
  constructor(private readonly defaultOrdersService: DefaultOrderService) {}

  @Post()
  create(@Body() createDefaultOrderDto: CreateDefaultOrderDto) {
    return this.defaultOrdersService.create(createDefaultOrderDto);
  }

  @Get()
  findAll() {
    return this.defaultOrdersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.defaultOrdersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDefaultOrderDto: UpdateDefaultOrderDto) {
    return this.defaultOrdersService.update(+id, updateDefaultOrderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.defaultOrdersService.remove(+id);
  }
}
