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
    public class FlightMastersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public FlightMastersController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/FlightMasters
        [HttpGet]
        public async Task<ActionResult<IEnumerable<FlightMaster>>> GetFlightMasters()
        {
            return await _context.FlightMasters.ToListAsync();
        }

        // GET: api/FlightMasters/5
        [HttpGet("{id}")]
        public async Task<ActionResult<FlightMaster>> GetFlightMaster(int id)
        {
            var flightMaster = await _context.FlightMasters.FindAsync(id);

            if (flightMaster == null)
            {
                return NotFound();
            }

            return flightMaster;
        }

        // PUT: api/FlightMasters/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutFlightMaster(int id, FlightMaster flightMaster)
        {
            if (id != flightMaster.FlightMasterID)
            {
                return BadRequest();
            }

            _context.Entry(flightMaster).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!FlightMasterExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/FlightMasters
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<FlightMaster>> PostFlightMaster(FlightMaster flightMaster)
        {
            _context.FlightMasters.Add(flightMaster);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetFlightMaster", new { id = flightMaster.FlightMasterID }, flightMaster);
        }

        // DELETE: api/FlightMasters/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteFlightMaster(int id)
        {
            var flightMaster = await _context.FlightMasters.FindAsync(id);
            if (flightMaster == null)
            {
                return NotFound();
            }

            _context.FlightMasters.Remove(flightMaster);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool FlightMasterExists(int id)
        {
            return _context.FlightMasters.Any(e => e.FlightMasterID == id);
        }
    }
}
