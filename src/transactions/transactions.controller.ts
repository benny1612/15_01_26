import { Body, Controller, Post } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { newPurchaseDto } from 'dto/purchases.dto';

@Controller('transactions')
export class TransactionsController {
  constructor(private transactionsServise: TransactionsService) {}
  @Post('purchase')
  async purchase(@Body() newPurchaseDto: newPurchaseDto) {
    const budget = this.transactionsServise.onModuleInit(newPurchaseDto);
  }
}
