import { Pipe, PipeTransform } from '@angular/core';
import { Iproduct } from 'src/app/model/filter';

@Pipe({
  name: 'filterPipe'
})
export class FilterPipePipe implements PipeTransform {

  transform(value: Iproduct[], SearchProdcut: string, searchCategory: string):Iproduct[]{
    if (!value){
    return []
  }
  
  return value.filter(product =>{
    return product.name.toLowerCase().includes((SearchProdcut || '').toLowerCase())&&
    product.category.toLowerCase().includes((searchCategory || '').toLowerCase())
  })

}
}
