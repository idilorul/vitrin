using System.ComponentModel.DataAnnotations;

namespace Vitrin.Api.Dtos;

public class UpdateScreenDto
{
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string Location { get; set; } = string.Empty;
}