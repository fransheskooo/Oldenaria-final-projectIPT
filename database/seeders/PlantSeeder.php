<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Plant;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PlantSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $plants = [
            [
                'name' => 'Monstera Deliciosa',
                'description' => 'A popular indoor plant with beautiful split leaves. Easy to care for and perfect for home decoration.',
                'price' => 45.99,
                'stock' => 15,
                'category_name' => 'Indoor Plants',
            ],
            [
                'name' => 'Snake Plant',
                'description' => 'Hardy indoor plant that purifies air. Very low maintenance and perfect for beginners.',
                'price' => 25.99,
                'stock' => 25,
                'category_name' => 'Indoor Plants',
            ],
            [
                'name' => 'Pothos',
                'description' => 'Versatile trailing plant that can grow in various conditions. Great for hanging baskets.',
                'price' => 19.99,
                'stock' => 30,
                'category_name' => 'Indoor Plants',
            ],
            [
                'name' => 'Aloe Vera',
                'description' => 'Medicinal succulent known for its healing properties. Easy to grow and maintain.',
                'price' => 12.99,
                'stock' => 20,
                'category_name' => 'Succulents',
            ],
            [
                'name' => 'Jade Plant',
                'description' => 'Classic succulent with thick, glossy leaves. Symbol of good luck and prosperity.',
                'price' => 18.99,
                'stock' => 18,
                'category_name' => 'Succulents',
            ],
            [
                'name' => 'Rosemary',
                'description' => 'Aromatic herb perfect for cooking. Drought-tolerant and loves full sun.',
                'price' => 8.99,
                'stock' => 40,
                'category_name' => 'Herbs',
            ],
            [
                'name' => 'Basil',
                'description' => 'Essential culinary herb with fragrant leaves. Perfect for Italian cuisine.',
                'price' => 6.99,
                'stock' => 35,
                'category_name' => 'Herbs',
            ],
            [
                'name' => 'Tomato Plant',
                'description' => 'Classic vegetable plant that produces delicious homegrown tomatoes.',
                'price' => 9.99,
                'stock' => 22,
                'category_name' => 'Vegetables',
            ],
            [
                'name' => 'Lavender',
                'description' => 'Beautiful flowering plant with calming fragrance. Perfect for gardens and containers.',
                'price' => 14.99,
                'stock' => 28,
                'category_name' => 'Flowers',
            ],
            [
                'name' => 'Sunflower',
                'description' => 'Tall, cheerful flower that follows the sun. Great for gardens and cut flowers.',
                'price' => 7.99,
                'stock' => 50,
                'category_name' => 'Flowers',
            ],
            [
                'name' => 'Fiddle Leaf Fig',
                'description' => 'Trendy indoor plant with large, violin-shaped leaves. Statement piece for any room.',
                'price' => 55.99,
                'stock' => 8,
                'category_name' => 'Indoor Plants',
            ],
            [
                'name' => 'Peace Lily',
                'description' => 'Elegant indoor plant with white flowers. Known for air-purifying qualities.',
                'price' => 32.99,
                'stock' => 12,
                'category_name' => 'Indoor Plants',
            ],
            [
                'name' => 'Cactus Mix',
                'description' => 'Assorted small cacti perfect for desert gardens and indoor arrangements.',
                'price' => 15.99,
                'stock' => 33,
                'category_name' => 'Cacti',
            ],
            [
                'name' => 'Boston Fern',
                'description' => 'Lush, green fern perfect for hanging baskets and shady areas.',
                'price' => 22.99,
                'stock' => 16,
                'category_name' => 'Ferns',
            ],
            [
                'name' => 'Apple Tree',
                'description' => 'Fruit tree that produces delicious apples. Great for home orchards.',
                'price' => 45.99,
                'stock' => 10,
                'category_name' => 'Fruits',
            ],
            [
                'name' => 'Oak Tree',
                'description' => 'Majestic shade tree that provides excellent coverage and supports wildlife.',
                'price' => 65.99,
                'stock' => 5,
                'category_name' => 'Trees',
            ],
        ];

        foreach ($plants as $plantData) {
            $category = Category::where('name', $plantData['category_name'])->first();
            
            if ($category) {
                Plant::create([
                    'name' => $plantData['name'],
                    'description' => $plantData['description'],
                    'price' => $plantData['price'],
                    'stock' => $plantData['stock'],
                    'category_id' => $category->id,
                ]);
            }
        }
    }
}
