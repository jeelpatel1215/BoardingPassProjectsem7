using BoardingPassAPI.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BoardingPassAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DashboardController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("stats")]
        public async Task<IActionResult> GetDashboardStats()
        {
            try
            {
                var today = DateTime.Today;

                // Only DepartureTime now
                var totalFlightsToday = await _context.Flights
                    .CountAsync(f => f.DepartureTime.Date == today);

                var totalPassengers = await _context.Passengers.CountAsync();

                var totalBoardingPasses = await _context.BoardingPasses
                    .CountAsync(bp => bp.CreatedAt.Date == today);

                return Ok(new
                {
                    TotalFlightsToday = totalFlightsToday,
                    TotalPassengers = totalPassengers,
                    BoardingPassesGenerated = totalBoardingPasses
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Error fetching dashboard stats",
                    error = ex.Message
                });
            }
        }
    }
}
