import { Module } from '@nestjs/common';
import { DronConnService } from './dron-conn.service';
import { DronConnGateway } from './dron-conn.gateway';

@Module({
  providers: [DronConnGateway, DronConnService],
})
export class DronConnModule {}
