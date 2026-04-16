import { Component, signal, effect } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-signal-product',
  imports: [],
  templateUrl: './signal-product.html',
  styleUrl: './signal-product.css',
})
export class SignalProduct {
   search = signal('');
  products = signal<string[]>(['Laptop', 'Mobile', 'Tablet', 'Monitor', 'keyboard']);
  filteredProducts = signal<string[]>(this.products());
  constructor(private router: Router,
    private route: ActivatedRoute) {
    this.route.queryParamMap.subscribe(params => {
      this.search.set(params.get('search') || '');

    });
    effect(() => {
      const value = this.search().toLowerCase();
      this.filteredProducts.set(this.products().filter(p => p.toLowerCase().includes(value)));
    });
  }
 

  updateURL(){
    this.router.navigate([], {
      queryParams: { search: this.search() },
    });
  }
}
