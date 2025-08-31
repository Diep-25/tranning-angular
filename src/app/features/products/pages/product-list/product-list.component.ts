import { Component, OnInit } from '@angular/core';
import { LoaddingComponent } from '../../../../shared/components/loadding/loadding.component';
import { Product } from '../../../../shared/models/product';
import { ProductService } from '../../service/product.service';
import { FormatPricePipe } from '../../../../shared/pips/format-price.pipe';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [LoaddingComponent, FormatPricePipe],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = []
  isLoading: boolean = false

  constructor (private productService: ProductService) {}

  ngOnInit() {
    this.isLoading = true

    this.productService.getAll().subscribe({
      next: (res) => {
        
        this.products = res;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        alert('Không load được dữ liệu!');
      }
    })
  }
}
