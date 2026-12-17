using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Vitrin.Api.Data;
using Vitrin.Api.Models;

namespace Vitrin.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MediaController : ControllerBase
{
    private const long MaxFileSize = 100 * 1024 * 1024; // 100 MB

    private static readonly Dictionary<string, string> AllowedTypes =
        new(StringComparer.OrdinalIgnoreCase)
        {
            [".jpg"] = "image/jpeg",
            [".jpeg"] = "image/jpeg",
            [".png"] = "image/png",
            [".webp"] = "image/webp",
            [".mp4"] = "video/mp4",
            [".webm"] = "video/webm",
        };

    private readonly VitrinDbContext _db;

    public MediaController(VitrinDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var items = await _db.MediaItems.ToListAsync();
        return Ok(items);
    }

    [HttpPost]
    [RequestSizeLimit(MaxFileSize + 1024 * 1024)]
    public async Task<IActionResult> Upload(IFormFile file)
    {
        // 1. Kontroller
        if (file == null || file.Length == 0)
        {
            return BadRequest("Dosya boş.");
        }

        if (file.Length > MaxFileSize)
        {
            return BadRequest("Dosya en fazla 100 MB olabilir.");
        }

        var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!AllowedTypes.TryGetValue(extension, out var contentType))
        {
            return BadRequest("Sadece JPG, PNG, WEBP, MP4 ve WEBM yüklenebilir.");
        }

        // 2. Dosyayı diske yaz
        var storedName = $"{Guid.NewGuid()}{extension}";

        var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");
        Directory.CreateDirectory(uploadsFolder);

        var filePath = Path.Combine(uploadsFolder, storedName);
        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await file.CopyToAsync(stream);
        }

        // 3. Bilgilerini veritabanına kaydet
        var media = new Media
        {
            FileName = file.FileName,
            ContentType = contentType,
            Size = file.Length,
            Url = $"/uploads/{storedName}",
            UploadedAt = DateTime.UtcNow
        };

        _db.MediaItems.Add(media);
        await _db.SaveChangesAsync();

        return Ok(media);
    }
}