import { Module } from '@nestjs/common';
import { DronConnModule } from './dron-conn/dron-conn.module';

@Module({
  imports: [DronConnModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
