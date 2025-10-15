namespace BoardingPassAPI.Models
{
    public class BoardingPassRequest
    {
        public string TicketNumber { get; set; }
        public string IdProof { get; set; }
        public double LuggageWeight { get; set; } // in kg
        public string LuggageDetails { get; set; } // optional notes
        public int StaffId { get; set; } // optional - who created the BP
    }
}
