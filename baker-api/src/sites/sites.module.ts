import { Module } from '@nestjs/common';
import { SiteService } from './sites.service';
import { SitesController } from './sites.controller';

@Module({
  controllers: [SitesController],
  providers: [SiteService],
})
export class SitesModule {}
