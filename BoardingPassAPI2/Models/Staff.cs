using System.ComponentModel.DataAnnotations;

namespace BoardingPassAPI2.Models
{
    public class Staff
    {
        [Key]
        public int StaffID { get; set; }

        [Required]
        public string Name { get; set; }

        [Required]
        public string Username { get; set; }

        [Required]
        public string Password { get; set; }

        [Required]
        public string Role { get; set; } // e.g. "CheckIn", "Security", "Gate"
    }
}
