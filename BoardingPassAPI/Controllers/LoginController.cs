using BoardingPassAPI.Data;
using BoardingPassAPI.Models;
using Microsoft.AspNetCore.Mvc;
using System.Linq;

namespace BoardingPassAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly AppDbContext _context;

        public LoginController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest login)
        {
            var user = _context.Staffs
                .FirstOrDefault(s => s.Username == login.Username && s.Password == login.Password);

            if (user == null)
                return Unauthorized(new { message = "Invalid credentials" });

            //Return role to frontend
            return Ok(new
            {
                message = "Login successful",
                role = user.Role,
                staffId = user.StaffID,
                name = user.Name
            });
        }
    }
}

