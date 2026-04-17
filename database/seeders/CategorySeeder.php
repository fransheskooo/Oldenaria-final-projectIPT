<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            ['name' => 'Indoor Plants'],
            ['name' => 'Outdoor Plants'],
            ['name' => 'Succulents'],
            ['name' => 'Herbs'],
            ['name' => 'Flowers'],
            ['name' => 'Trees'],
            ['name' => 'Vegetables'],
            ['name' => 'Fruits'],
            ['name' => 'Ferns'],
            ['name' => 'Cacti'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
