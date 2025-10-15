using BoardingPassAPI.Data;
using BoardingPassAPI.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QRCoder;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using ZXing.QrCode.Internal;




namespace BoardingPassAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BoardingPassesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BoardingPassesController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet("GenerateQRCode/{bpid}")]
        public IActionResult GenerateQRCode(int bpid)
        {
            var boardingPass = _context.BoardingPasses.FirstOrDefault(bp => bp.BPID == bpid);
            if (boardingPass == null)
                return NotFound();

            byte[] qrBytes = Convert.FromBase64String(boardingPass.QRCodeData);
            return File(qrBytes, "image/png", $"boardingpass_{bpid}.png");
        }


        [HttpPost("checkin")]
        public async Task<IActionResult> CheckIn([FromBody] CheckInRequest request)
        {
            // 1. Validate passenger
            var passenger = await _context.Passengers
                .FirstOrDefaultAsync(p => p.TicketNumber == request.TicketNumber);

            if (passenger == null)
                return NotFound("Passenger not found!");

            // 2. Validate luggage
            if (request.LuggageWeight > 20)
                return BadRequest("Luggage exceeds 20kg limit (20kg max).");

            // 3. Get flight details
            var flight = await _context.Flights
                .FirstOrDefaultAsync(f => f.FlightNumber == passenger.FlightNumber);

            if (flight == null)
                return NotFound("Flight not found!");

            // 4. Generate QR Code data
            string qrContent = $"Ticket: {passenger.TicketNumber}, Name: {passenger.PassengerName}, Flight: {flight.FlightNumber}, Seat: {passenger.SeatNumber}, Gate: {flight.GateNo}";
            string qrBase64;

            using (var qrGenerator = new QRCodeGenerator())
            {
                var qrCodeData = qrGenerator.CreateQrCode(qrContent, QRCodeGenerator.ECCLevel.Q);
                var qrCode = new PngByteQRCode(qrCodeData);
                qrBase64 = Convert.ToBase64String(qrCode.GetGraphic(20));
            }

            // 5. Create BoardingPass record
            var boardingPass = new BoardingPass
            {
                TicketNumber = passenger.TicketNumber,
                IDProofNumber = request.IDProof,
                LuggageWeight = request.LuggageWeight,
                LuggageDetails = request.LuggageDetails,
                QRCodeData = qrBase64,
                BoardingTime = flight.DepartureTime,
                GateNo = flight.GateNo,
                CreatedAt = DateTime.Now
            };

            _context.BoardingPasses.Add(boardingPass);
            await _context.SaveChangesAsync();

            // 6. Return response
            return Ok(boardingPass);
        }


        // GET: api/BoardingPasses
        [HttpGet]
        public async Task<ActionResult<IEnumerable<BoardingPass>>> GetBoardingPasses()
        {
            return await _context.BoardingPasses.ToListAsync();
        }

        // GET: api/BoardingPasses/5
        [HttpGet("{id}")]
        public async Task<ActionResult<BoardingPass>> GetBoardingPass(int id)
        {
            var boardingPass = await _context.BoardingPasses.FindAsync(id);

            if (boardingPass == null)
            {
                return NotFound();
            }

            return boardingPass;
        }

        // PUT: api/BoardingPasses/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutBoardingPass(int id, BoardingPass boardingPass)
        {
            if (id != boardingPass.BPID)
            {
                return BadRequest();
            }

            _context.Entry(boardingPass).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!BoardingPassExists(id))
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

        // POST: api/BoardingPasses
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<BoardingPass>> PostBoardingPass(BoardingPass boardingPass)
        {
            _context.BoardingPasses.Add(boardingPass);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetBoardingPass", new { id = boardingPass.BPID }, boardingPass);
        }

        // DELETE: api/BoardingPasses/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBoardingPass(int id)
        {
            var boardingPass = await _context.BoardingPasses.FindAsync(id);
            if (boardingPass == null)
            {
                return NotFound();
            }

            _context.BoardingPasses.Remove(boardingPass);
            await _context.SaveChangesAsync();

            return NoContent();
        }
        // ✅ Fetch Passenger API
        [HttpGet("fetch/{ticketNumber}")]
        public async Task<IActionResult> FetchPassenger(string ticketNumber)
        {
            var passenger = await _context.Passengers
                .FirstOrDefaultAsync(p => p.TicketNumber.Trim().ToLower() == ticketNumber.Trim().ToLower());

            if (passenger == null)
                return NotFound("Passenger not found.");

            return Ok(passenger);
        }

        private bool BoardingPassExists(int id)
        {
            return _context.BoardingPasses.Any(e => e.BPID == id);
        }

        // POST api/boardingpasses/generate
        [HttpPost("generate")]
        public async Task<IActionResult> Generate([FromBody] BoardingPassRequest request)
        {
            if (request == null || string.IsNullOrEmpty(request.TicketNumber))
                return BadRequest(new { message = "Ticket number is required." });

            var passenger = await _context.Passengers
                                          .FirstOrDefaultAsync(p => p.TicketNumber == request.TicketNumber);

            if (passenger == null)
                return NotFound(new { message = "Passenger not found" });

            var flight = await _context.Flights
                                       .FirstOrDefaultAsync(f => f.FlightNumber == passenger.FlightNumber);

            if (flight == null)
                return NotFound(new { message = "Flight not found" });

            // Generate QR code
            string qrText = $"Passenger: {passenger.PassengerName}, Flight: {flight.FlightNumber}, " +
                            $"Seat: {passenger.SeatNumber}, Source: {flight.Source}, Destination: {flight.Destination}";
            byte[] qrBytes = GenerateQRCode(qrText);
            string qrBase64 = Convert.ToBase64String(qrBytes);

            var boardingPass = new BoardingPass
            {
                TicketNumber = passenger.TicketNumber,
                PassengerId = passenger.PassengerID,
                IDProofNumber = request.IdProof,
                LuggageWeight = request.LuggageWeight,
                LuggageDetails = request.LuggageDetails,
                BoardingTime = flight.DepartureTime,
                GateNo = flight.GateNo,
                CreatedAt = DateTime.Now,
                QRCodeData = qrBase64
            };

            _context.BoardingPasses.Add(boardingPass);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                passengerName = passenger.PassengerName,
                flightNumber = flight.FlightNumber,
                source = flight.Source,
                destination = flight.Destination,
                seatNumber = passenger.SeatNumber,
                gateNo = flight.GateNo,
                boardingTime = flight.DepartureTime,
                luggageWeight = boardingPass.LuggageWeight,
                luggageDetails = boardingPass.LuggageDetails,
                qrCodeBase64 = qrBase64
            });
        }



        // ✅ Utility method for QR code generation
        private byte[] GenerateQRCode(string qrText)
        {
            using (var qrGenerator = new QRCodeGenerator())
            {
                var qrCodeData = qrGenerator.CreateQrCode(qrText, QRCodeGenerator.ECCLevel.Q);
                var qrCode = new PngByteQRCode(qrCodeData);
                return qrCode.GetGraphic(20);
            }
        }
       


    }
}
