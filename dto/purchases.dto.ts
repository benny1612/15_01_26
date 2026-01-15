import { IsEmail, IsNotEmpty } from 'class-validator';
export class newPurchaseDto {


  @IsNotEmpty()
  id: string
  @IsNotEmpty()
  name:string
  @IsNotEmpty()
  type :string
  @IsNotEmpty()
  quantity:number
  @IsNotEmpty()
  pricePerUnit:number


}