import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AerolineasModule } from './aerolineas/aerolineas.module';

@Module({
  imports: [AerolineasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
