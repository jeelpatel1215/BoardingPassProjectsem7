using System.ComponentModel.DataAnnotations;

namespace BoardingPassAPI2.Models
{
    public class FlightMaster
    {
        [Key]
        public int FlightMasterID { get; set; }

        [Required]
        public string FlightNumber { get; set; }

        [Required]
        public string Airline { get; set; }

        [Required]
        public string Source { get; set; }

        [Required]
        public string Destination { get; set; }

        public int Capacity { get; set; } // total seats
    }
}
