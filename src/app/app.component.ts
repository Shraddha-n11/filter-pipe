import { Component, OnInit } from '@angular/core';
import { Iproduct } from './model/filter';
import { FilterPipePipe } from './filter-pipe.pipe';
import { products } from './const/filter';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'filter-pipe';

  searchProduct: string = '';
  searchCategory: string = '';

  productArr: Array<Iproduct> =[]


  constructor() { }


  ngOnInit(): void {
    this.productArr = products
}
}
