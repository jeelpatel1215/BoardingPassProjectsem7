using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BoardingPassAPI.Data;
using BoardingPassAPI.Models;

namespace BoardingPassAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StaffsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public StaffsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Staffs
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Staff>>> GetStaffs()
        {
            return await _context.Staffs.ToListAsync();
        }

        // GET: api/Staffs/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Staff>> GetStaff(int id)
        {
            var staff = await _context.Staffs.FindAsync(id);

            if (staff == null)
            {
                return NotFound();
            }

            return staff;
        }

        // PUT: api/Staffs/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutStaff(int id, Staff staff)
        {
            if (id != staff.StaffID)
            {
                return BadRequest();
            }

            _context.Entry(staff).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!StaffExists(id))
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

        // POST: api/Staffs
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Staff>> PostStaff(Staff staff)
        {
            _context.Staffs.Add(staff);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetStaff", new { id = staff.StaffID }, staff);
        }
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest loginStaff)
        {
            if (string.IsNullOrEmpty(loginStaff.Username) || string.IsNullOrEmpty(loginStaff.Password))
                return BadRequest(new { message = "Username and Password are required" });

            // Use AsNoTracking for speed
            var staff = await _context.Staffs
                .AsNoTracking()
                .FirstOrDefaultAsync(s => s.Username == loginStaff.Username && s.Password == loginStaff.Password);

            if (staff == null)
                return Unauthorized(new { message = "Invalid Username or Password" });

            return Ok(new { message = "Login successful", staff });
        }





        // DELETE: api/Staffs/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteStaff(int id)
        {
            var staff = await _context.Staffs.FindAsync(id);
            if (staff == null)
            {
                return NotFound();
            }

            _context.Staffs.Remove(staff);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool StaffExists(int id)
        {
            return _context.Staffs.Any(e => e.StaffID == id);
        }
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] StaffRegistrationRequest request)
        {
            // Basic validation
            if (string.IsNullOrEmpty(request.Username) || string.IsNullOrEmpty(request.Password))
                return BadRequest(new { message = "Username and Password are required" });

            // Check if username already exists
            var existingStaff = await _context.Staffs
                .AsNoTracking()
                .FirstOrDefaultAsync(s => s.Username == request.Username);

            if (existingStaff != null)
                return BadRequest(new { message = "Username already exists" });

            // Create new staff
            var staff = new Staff
            {
                Name = request.Name,
                Username = request.Username,
                Password = request.Password,
                Role = request.Role,
                Email = request.Email,
                ContactNo = request.ContactNo
            };

            _context.Staffs.Add(staff);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Registration successful", staff });
        }

    }
}
