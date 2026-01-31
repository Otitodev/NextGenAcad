import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: Product[] = [];

  getItems(): Product[] {
    return this.cartItems;
  }

  getCount(): number {
    return this.cartItems.length;
  }

  addToCart(product: Product): void {
    if (!this.isInCart(product.id)) {
      this.cartItems.push(product);
    }
  }

  removeFromCart(productId: number): void {
    this.cartItems = this.cartItems.filter(p => p.id !== productId);
  }

  toggleCartItem(product: Product): void {
    if (this.isInCart(product.id)) {
      this.removeFromCart(product.id);
    } else {
      this.addToCart(product);
    }
  }

  isInCart(productId: number): boolean {
    return this.cartItems.some(p => p.id === productId);
  }

  clearCart(): void {
    this.cartItems = [];
  }
}
