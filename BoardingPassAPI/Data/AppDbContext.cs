namespace BoardingPassAPI.Data
{
    using BoardingPassAPI.Models;
    using Microsoft.EntityFrameworkCore;
    using System.Net.Sockets;

    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // DbSets for all entities
        public DbSet<Staff> Staffs { get; set; }
        public DbSet<Flight> Flights { get; set; }
        public DbSet<Passenger> Passengers { get; set; }
        public DbSet<BoardingPass> BoardingPasses { get; set; }
       // public DbSet<Ticket> Tickets { get; set; }  // ✅ Added Ticket DbSet

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Map each model to the correct singular table name
            modelBuilder.Entity<Staff>().ToTable("Staff");
            modelBuilder.Entity<Flight>().ToTable("Flight");
            modelBuilder.Entity<Passenger>().ToTable("Passenger");
            modelBuilder.Entity<BoardingPass>().ToTable("BoardingPass");
           // modelBuilder.Entity<Ticket>().ToTable("Ticket"); // ✅ Map Ticket to table

            base.OnModelCreating(modelBuilder);
        }
    }
}
