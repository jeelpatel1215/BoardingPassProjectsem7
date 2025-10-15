using BoardingPassAPI2.Models;
using Microsoft.EntityFrameworkCore;

namespace BoardingPassAPI2.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions options):base(options) 
        { 
        }
        
        public DbSet<Admin> Admins { get; set; }
        public DbSet<Staff> Staffs { get; set; }
        public DbSet<FlightMaster> FlightMasters { get; set; }
        public DbSet<DailySchedule> DailySchedules { get; set; }
        public DbSet<Passenger> Passengers { get; set; }
        public DbSet<BoardingPass> BoardingPasses { get; set; }
            
        
        
    }
}
