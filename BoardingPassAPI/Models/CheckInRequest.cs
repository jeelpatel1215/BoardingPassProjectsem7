namespace BoardingPassAPI.Models
{
    public class CheckInRequest
    {
        public string TicketNumber { get; set; }
        public string IDProof { get; set; }
        public float LuggageWeight { get; set; }
        public string LuggageDetails { get; set; }
    }
}
