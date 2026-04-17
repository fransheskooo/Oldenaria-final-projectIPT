<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Plant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PlantController extends Controller
{
    /**
     * Display a listing of plants.
     */
    public function index(Request $request)
    {
        $query = Plant::with('category');

        // Filter by category if provided
        if ($request->has('category') && $request->category) {
            $query->where('category_id', $request->category);
        }

        // Search functionality
        if ($request->has('search') && $request->search) {
            $query->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('description', 'like', '%' . $request->search . '%');
        }

        $plants = $query->orderBy('name')->paginate(12);
        $categories = Category::all();

        return Inertia::render('Plants/Index', [
            'plants' => $plants,
            'categories' => $categories,
            'filters' => $request->only(['category', 'search']),
        ]);
    }

    /**
     * Show the form for creating a new plant (admin only).
     */
    public function create()
    {
        $categories = Category::all();
        return Inertia::render('Admin/Plants/Create', [
            'categories' => $categories,
        ]);
    }

    /**
     * Store a newly created plant in storage (admin only).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'category_id' => 'required|exists:categories,id',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $plantData = $validated;

        // Handle image upload
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('plants', 'public');
            $plantData['image_path'] = $imagePath;
        }

        Plant::create($plantData);

        return redirect()->route('admin.plants.index')
            ->with('success', 'Plant created successfully!');
    }

    /**
     * Display the specified plant.
     */
    public function show(Plant $plant)
    {
        $plant->load('category');
        
        // Get related plants
        $relatedPlants = Plant::where('category_id', $plant->category_id)
            ->where('id', '!=', $plant->id)
            ->take(4)
            ->get();

        return Inertia::render('Plants/Show', [
            'plant' => $plant,
            'relatedPlants' => $relatedPlants,
        ]);
    }

    /**
     * Show the form for editing the specified plant (admin only).
     */
    public function edit(Plant $plant)
    {
        $plant->load('category');
        $categories = Category::all();

        return Inertia::render('Admin/Plants/Edit', [
            'plant' => $plant,
            'categories' => $categories,
        ]);
    }

    /**
     * Update the specified plant in storage (admin only).
     */
    public function update(Request $request, Plant $plant)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'category_id' => 'required|exists:categories,id',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $plantData = $validated;

        // Handle image upload
        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($plant->image_path) {
                Storage::disk('public')->delete($plant->image_path);
            }
            
            $imagePath = $request->file('image')->store('plants', 'public');
            $plantData['image_path'] = $imagePath;
        }

        $plant->update($plantData);

        return redirect()->route('admin.plants.index')
            ->with('success', 'Plant updated successfully!');
    }

    /**
     * Remove the specified plant from storage (admin only).
     */
    public function destroy(Plant $plant)
    {
        // Delete image if exists
        if ($plant->image_path) {
            Storage::disk('public')->delete($plant->image_path);
        }

        $plant->delete();

        return redirect()->route('admin.plants.index')
            ->with('success', 'Plant deleted successfully!');
    }

    /**
     * Get plants for API (for cart functionality).
     */
    public function getPlantDetails(Plant $plant)
    {
        return response()->json([
            'plant' => $plant->load('category'),
        ]);
    }
}
