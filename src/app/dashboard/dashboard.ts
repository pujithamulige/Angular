import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {

  selectedCategory = 'women';
  selectedSubCategory = 'all';

  // Main Categories
  categories = [
    { name: 'Women', key: 'women' },
    { name: 'Men', key: 'men' },
    { name: 'Kids', key: 'kids' }
  ];

  // Subcategories (10 each)
  subCategories: any = {
    women: [
      'Kurti', 'Saree', 'Western', 'Leggings', 'Salwar Suit',
      'Lehenga', 'Nightwear', 'Tops', 'Jeans', 'Ethnic Wear'
    ],
    men: [
      'Shirts', 'T-Shirts', 'Jeans', 'Trousers', 'Blazers',
      'Shorts', 'Track Pants', 'Jackets', 'Innerwear', 'Ethnic Wear'
    ],
    kids: [
      'Frocks', 'Daily Wear', 'Party Wear', 'School Wear', 'Winter Wear',
      'Nightwear', 'Ethnic Wear', 'T-Shirts', 'Shorts', 'Baby Wear'
    ]
  };

  // Products array
  products: any[] = [];

  constructor() {
    this.generateProducts();
  }

  // Generate 20 products for EACH subcategory
  generateProducts() {

    // Women products
    this.subCategories.women.forEach((sub: string) => {
      for (let i = 1; i <= 20; i++) {
        this.products.push({
          title: `Women ${sub} ${i}`,
          category: 'women',
          sub: sub
        });
      }
    });

    // Men products
    this.subCategories.men.forEach((sub: string) => {
      for (let i = 1; i <= 20; i++) {
        this.products.push({
          title: `Men ${sub} ${i}`,
          category: 'men',
          sub: sub
        });
      }
    });

    // Kids products
    this.subCategories.kids.forEach((sub: string) => {
      for (let i = 1; i <= 20; i++) {
        this.products.push({
          title: `Kids ${sub} ${i}`,
          category: 'kids',
          sub: sub
        });
      }
    });

  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.selectedSubCategory = 'all';
  }

  selectSubCategory(sub: string) {
    this.selectedSubCategory = sub;
  }
}
