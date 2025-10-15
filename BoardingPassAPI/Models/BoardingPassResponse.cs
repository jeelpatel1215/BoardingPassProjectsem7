namespace BoardingPassAPI.Models
{
    public class BoardingPassResponse
    {
        public int BPID { get; set; }
        public string TicketNumber { get; set; }
        public string PassengerName { get; set; }
        public string FlightNumber { get; set; }
        public string Source { get; set; }
        public string Destination { get; set; }
        public string SeatNumber { get; set; }
        public string IDProofNumber { get; set; }
        public double LuggageWeight { get; set; }
        public string LuggageDetails { get; set; }
        public DateTime BoardingTime { get; set; }
        public string GateNo { get; set; }
        public string QRCodeBase64 { get; set; }
    }
}
