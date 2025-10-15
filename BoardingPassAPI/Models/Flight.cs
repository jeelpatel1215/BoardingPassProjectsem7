using System.ComponentModel.DataAnnotations;

namespace BoardingPassAPI.Models
{
    public class Flight
    {
            [Key]
            public int FlightID { get; set; }
            public string FlightNumber { get; set; }
            public string Source { get; set; }
            public string Destination { get; set; }
            public DateTime DepartureTime { get; set; }
           // public DateTime DepartureDate { get; set; }
            public string GateNo { get; set; }
        

    }
}
