<?php

use App\Models\Post;

it('gives an article its own photograph and nothing where it has none', function (): void {
    $withPicture = Post::factory()->create([
        'published_at' => now()->subDay(),
        'cover_image_path' => 'posts/gala-day.webp',
    ]);

    $withoutPicture = Post::factory()->create([
        'published_at' => now()->subDays(2),
        'cover_image_path' => null,
    ]);

    $this->get(route('news.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('posts.data.0.image', fn (?string $url): bool => str_contains((string) $url, 'posts/gala-day.webp'))
            ->where('posts.data.1.image', null)
            ->etc());

    $this->get(route('news.show', $withPicture))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('post.image', fn (?string $url): bool => str_contains((string) $url, 'posts/gala-day.webp'))
            ->etc());

    $this->get(route('news.show', $withoutPicture))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('post.image', null)->etc());
});

it('carries the photograph through to the home page', function (): void {
    Post::factory()->create([
        'published_at' => now()->subDay(),
        'cover_image_path' => 'posts/podium.webp',
    ]);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('news.0.image', fn (?string $url): bool => str_contains((string) $url, 'posts/podium.webp'))
            ->etc());
});
