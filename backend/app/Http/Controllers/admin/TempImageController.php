<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\File;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\ImageManager;

class TempImageController extends Controller
{
    public function store(Request $request)
    {
        try {
            $validate = Validator::make($request->all(), [
                'image' => 'required|file|mimes:jpeg,png,jpg,gif,svg,webp|max:8192'
            ]);

            if ($validate->fails()) {
                return response()->json(['status' => false, 'error' => $validate->errors('image')], 422);
            }

            $imageFile = $request->file('image');
            $ext = $imageFile->getClientOriginalExtension();
            $imageName = strtotime('now') . '.' . $ext;

            // Ensure directories exist
            $tempDir = public_path('uploads/temp');
            $thumbDir = public_path('uploads/temp/thumb');
            if (!File::exists($tempDir)) {
                File::makeDirectory($tempDir, 0775, true);
            }
            if (!File::exists($thumbDir)) {
                File::makeDirectory($thumbDir, 0775, true);
            }

            // Persist DB record first
            $tempImage = new TempImage();
            $tempImage->name = $imageName;
            $tempImage->save();

            // Move original
            $imageFile->move($tempDir, $imageName);

            // Create small thumbnail (best-effort)
            try {
                $manager = new ImageManager(Driver::class);
                $sourcePath = $tempDir . DIRECTORY_SEPARATOR . $imageName;
                $destPath = $thumbDir . DIRECTORY_SEPARATOR . $imageName;
                $img = $manager->read($sourcePath);
                $img->coverDown(300, 300);
                $img->save($destPath);
            } catch (\Throwable $thumbEx) {
                // Log and continue without failing the entire request
                Log::warning('Thumbnail generation failed: ' . $thumbEx->getMessage());
            }

            return response()->json(['status' => true, 'message' => 'Image uploaded successfully', 'data' => $tempImage]);
        } catch (\Throwable $e) {
            Log::error('Temp image upload failed: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString(),
            ]);
            return response()->json([
                'status' => false,
                'error' => ['image' => ['Failed to upload image. Please try a different file.']]
            ], 500);
        }
    }
}
