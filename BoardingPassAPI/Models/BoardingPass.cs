using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BoardingPassAPI.Models
{
    public class BoardingPass
    {
        [Key]
        public int BPID { get; set; }
        public string TicketNumber { get; set; }
        public string IDProofNumber { get; set; }
        public double LuggageWeight { get; set; }
        public string LuggageDetails { get; set; }
        [Column(TypeName = "nvarchar(max)")]
        public string QRCodeData { get; set; }
        public DateTime BoardingTime { get; set; }
        public string GateNo { get; set; }
        public DateTime CreatedAt { get; set; }
        public int PassengerId { get; set; }
        public Passenger Passenger { get; set; }



    }
}
