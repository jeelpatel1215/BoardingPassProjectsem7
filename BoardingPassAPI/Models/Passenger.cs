using System.ComponentModel.DataAnnotations;

namespace BoardingPassAPI.Models
{
    public class Passenger
    {
            [Key]
            public int PassengerID { get; set; }
            public string TicketNumber { get; set; }
            public string PassengerName { get; set; }
            public string FlightNumber { get; set; }
            public string SeatNumber { get; set; }
            public DateTime BookingDate { get; set; }
        

    }
}
