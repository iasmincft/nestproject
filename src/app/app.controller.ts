import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Post } from '@nestjs/common';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/teste')
  getTest() {
    return 'Rota de teste de api';
  }

  @Post('/teste')
  createTest() {
    return 'Rota post funcionando';
  }
}
