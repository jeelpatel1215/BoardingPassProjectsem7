using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BoardingPassAPI2.Models
{
    public class BoardingPass
    {
        [Key]
        public int BoardingPassID { get; set; }

        [Required]
        public string TicketNumber { get; set; }

        [Required]
        public string PassengerName { get; set; }

        [Required]
        public string FlightNumber { get; set; }

        [Required]
        public string SeatNumber { get; set; }

        public string GateNo { get; set; }

        public DateTime BoardingTime { get; set; } = DateTime.Now.AddMinutes(30);

        public double LuggageWeight { get; set; }

        public string LuggageDetails { get; set; }

        public string IDProof { get; set; }

        public string QRCodeBase64 { get; set; }

        // Relationships
        [ForeignKey("Passenger")]
        public int PassengerID { get; set; }
        public Passenger Passenger { get; set; }
    }
}
