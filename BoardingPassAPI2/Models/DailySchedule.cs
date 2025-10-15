using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BoardingPassAPI2.Models
{
    public class DailySchedule
    {
        [Key]
        public int ScheduleID { get; set; }

        [Required]
        [ForeignKey("FlightMaster")]
        public int FlightMasterID { get; set; }

        public DateTime DepartureDate { get; set; }
        public DateTime DepartureTime { get; set; }

        public string GateNo { get; set; }
        public string Status { get; set; } // e.g., Scheduled, Boarding, Departed

        public FlightMaster FlightMaster { get; set; }
    }
}
