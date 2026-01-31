import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  constructor(private cartService: CartService) {}

  get cartItems(): Product[] {
    return this.cartService.getItems();
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }
}
