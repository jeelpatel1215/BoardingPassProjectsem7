using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BoardingPassAPI2.Data;
using BoardingPassAPI2.Models;

namespace BoardingPassAPI2.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PassengersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PassengersController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Passengers
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Passenger>>> GetPassengers()
        {
            return await _context.Passengers
                .Include(p => p.DailySchedule)
                    .ThenInclude(d => d.FlightMaster)
                .ToListAsync();
        }

        // GET: api/Passengers/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Passenger>> GetPassenger(int id)
        {
            var passenger = await _context.Passengers
                .Include(p => p.DailySchedule)
                    .ThenInclude(d => d.FlightMaster)
                .FirstOrDefaultAsync(p => p.PassengerID == id);

            if (passenger == null)
            {
                return NotFound();
            }

            return passenger;
        }

        // ✅ NEW ENDPOINT for fetching passengers by PNR
        // GET: api/Passengers/byPNR/PNR12345
        [HttpGet("byPNR/{pnr}")]
        public async Task<ActionResult<IEnumerable<Passenger>>> GetByPNR(string pnr)
        {
            if (string.IsNullOrWhiteSpace(pnr))
                return BadRequest("PNR cannot be empty.");

            var passengers = await _context.Passengers
                .Include(p => p.DailySchedule)
                    .ThenInclude(d => d.FlightMaster)
                .Where(p => p.PNR == pnr || p.PNR == pnr) // ✅ handle whichever field exists
                .ToListAsync();

            if (passengers == null || passengers.Count == 0)
                return NotFound($"No passengers found for PNR {pnr}.");

            return passengers;
        }

        // PUT: api/Passengers/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPassenger(int id, Passenger passenger)
        {
            if (id != passenger.PassengerID)
                return BadRequest();

            _context.Entry(passenger).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PassengerExists(id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }

        // POST: api/Passengers
        [HttpPost]
        public async Task<ActionResult<Passenger>> PostPassenger(Passenger passenger)
        {
            _context.Passengers.Add(passenger);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPassenger), new { id = passenger.PassengerID }, passenger);
        }

        // DELETE: api/Passengers/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePassenger(int id)
        {
            var passenger = await _context.Passengers.FindAsync(id);
            if (passenger == null)
                return NotFound();

            _context.Passengers.Remove(passenger);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool PassengerExists(int id)
        {
            return _context.Passengers.Any(e => e.PassengerID == id);
        }
    }
}
