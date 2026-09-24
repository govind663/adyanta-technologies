<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class BlogController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Article::where("published", true);

        if ($request->filled("category")) {
            $query->where("category", $request->input("category"));
        }

        $articles = $query->orderByDesc("published_date")->paginate(12);
        return response()->json($articles);
    }

    public function show(string $slug): JsonResponse
    {
        $article = Article::where("slug", $slug)->where("published", true)->firstOrFail();
        return response()->json($article);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "title" => "required|string|max:255",
            "slug" => "required|string|unique:articles,slug",
            "category" => "required|string|max:100",
            "author" => "required|string|max:100",
            "excerpt" => "required|string",
            "content" => "required|string",
        ]);

        $article = Article::create($validated);
        return response()->json($article, 201);
    }

    public function update(Request $request, Article $article): JsonResponse
    {
        $article->update($request->all());
        return response()->json($article);
    }

    public function destroy(Article $article): JsonResponse
    {
        $article->delete();
        return response()->json(["success" => true, "message" => "Article removed."]);
    }
}
