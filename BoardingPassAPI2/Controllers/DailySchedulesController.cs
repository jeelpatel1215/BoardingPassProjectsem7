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
    public class DailySchedulesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DailySchedulesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/DailySchedules
        [HttpGet]
        public async Task<ActionResult<IEnumerable<DailySchedule>>> GetDailySchedules()
        {
            return await _context.DailySchedules.ToListAsync();
        }

        // GET: api/DailySchedules/5
        [HttpGet("{id}")]
        public async Task<ActionResult<DailySchedule>> GetDailySchedule(int id)
        {
            var dailySchedule = await _context.DailySchedules.FindAsync(id);

            if (dailySchedule == null)
            {
                return NotFound();
            }

            return dailySchedule;
        }

        // PUT: api/DailySchedules/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutDailySchedule(int id, DailySchedule dailySchedule)
        {
            if (id != dailySchedule.ScheduleID)
            {
                return BadRequest();
            }

            _context.Entry(dailySchedule).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!DailyScheduleExists(id))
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

        // POST: api/DailySchedules
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<DailySchedule>> PostDailySchedule(DailySchedule dailySchedule)
        {
            _context.DailySchedules.Add(dailySchedule);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetDailySchedule", new { id = dailySchedule.ScheduleID }, dailySchedule);
        }

        // DELETE: api/DailySchedules/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteDailySchedule(int id)
        {
            var dailySchedule = await _context.DailySchedules.FindAsync(id);
            if (dailySchedule == null)
            {
                return NotFound();
            }

            _context.DailySchedules.Remove(dailySchedule);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool DailyScheduleExists(int id)
        {
            return _context.DailySchedules.Any(e => e.ScheduleID == id);
        }
    }
}
