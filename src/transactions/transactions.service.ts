import { newPurchaseDto } from 'dto/purchases.dto';

import {
  Injectable,
  OnApplicationShutdown,
  OnModuleInit,
} from '@nestjs/common';
import fs from 'fs/promises';

@Injectable()
export class TransactionsService implements OnModuleInit {
  async onModuleInit(newPurchaseDto) {
    const { quantity, pricePerUnit, id, name, type } = newPurchaseDto;
    const cost = quantity * pricePerUnit;

    try {
      const file = await fs.readFile('src/transactions/budget.json', 'utf8');
      const items = await fs.readFile('src/transactions/items.json', 'utf8');
      const js_items = JSON.parse(items);

      const js_file = JSON.parse(file);
      if ((js_file.budget - cost)>0) {
        const findItem = js_items.find((i) => i.id === id);
        if (findItem) {
          findItem.quantity += 1;
        } else {
          const newitem = {
            pricePerUnit,
            quantity,
            id,
            name,
            type,
            hasImage: false,
          };
          const myText = JSON.stringify(newitem);
          await fs.writeFile('src/transactions/items.json', myText);
        }
      }
    } catch (error) {
      console.log(error);
      return error;
    }
  }
}


