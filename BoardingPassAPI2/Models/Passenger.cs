using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BoardingPassAPI2.Models
{
    public class Passenger
    {
        [Key]
        public int PassengerID { get; set; }

        [Required]
        public string PassengerName { get; set; }

        [Required]
        public string PNR { get; set; }

        public string SeatNumber { get; set; }

        public string FlightNumber { get; set; }

        // Relationships
        [ForeignKey("DailySchedule")]
        public int DailyScheduleID { get; set; }
        public DailySchedule DailySchedule { get; set; }
    }
}

