using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BoardingPassAPI2.Data;
using BoardingPassAPI2.Models;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace BoardingPassAPI2.Controllers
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

        // ✅ GET all boarding passes
        [HttpGet]
        public async Task<ActionResult<IEnumerable<BoardingPass>>> GetBoardingPasses()
        {
            return await _context.BoardingPasses.ToListAsync();
        }

        // ✅ GET by ID
        [HttpGet("{id}")]
        public async Task<ActionResult<BoardingPass>> GetBoardingPass(int id)
        {
            var boardingPass = await _context.BoardingPasses.FindAsync(id);
            if (boardingPass == null)
                return NotFound();

            return boardingPass;
        }

        // ✅ UPDATE boarding pass
        [HttpPut("{id}")]
        public async Task<IActionResult> PutBoardingPass(int id, BoardingPass boardingPass)
        {
            if (id != boardingPass.BoardingPassID)
                return BadRequest();

            _context.Entry(boardingPass).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!BoardingPassExists(id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }

        // ✅ CREATE new boarding pass
        [HttpPost]
        public async Task<ActionResult<BoardingPass>> PostBoardingPass(BoardingPass boardingPass)
        {
            _context.BoardingPasses.Add(boardingPass);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetBoardingPass", new { id = boardingPass.BoardingPassID }, boardingPass);
        }

        // ✅ DELETE boarding pass
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBoardingPass(int id)
        {
            var boardingPass = await _context.BoardingPasses.FindAsync(id);
            if (boardingPass == null)
                return NotFound();

            _context.BoardingPasses.Remove(boardingPass);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool BoardingPassExists(int id)
        {
            return _context.BoardingPasses.Any(e => e.BoardingPassID == id);
        }

        // ✅ GENERATE & DOWNLOAD BOARDING PASS PDF
        [HttpGet("pdf/{boardingPassId}")]
        public async Task<IActionResult> DownloadPDF(int boardingPassId)
        {
            var bp = await _context.BoardingPasses
                .Include(b => b.Passenger)
                .ThenInclude(p => p.DailySchedule)
                .ThenInclude(d => d.FlightMaster)
                .FirstOrDefaultAsync(b => b.BoardingPassID == boardingPassId);

            if (bp == null)
                return NotFound();

            // ✅ Convert QR Base64 to byte[]
            byte[] qrBytes = Array.Empty<byte>();
            if (!string.IsNullOrEmpty(bp.QRCodeBase64))
            {
                try
                {
                    qrBytes = Convert.FromBase64String(bp.QRCodeBase64);
                }
                catch
                {
                    qrBytes = Array.Empty<byte>();
                }
            }

            // ✅ Generate PDF using QuestPDF
            var pdfBytes = Document.Create(container =>
            {
                container.Page(page =>
                {
                    page.Margin(30);
                    page.Size(PageSizes.A5);
                    page.PageColor(Colors.White);
                    page.DefaultTextStyle(x => x.FontSize(14));

                    page.Header()
                        .AlignCenter()
                        .Text($"Boarding Pass - {bp.Passenger?.PassengerName ?? "Unknown Passenger"}")
                        .FontSize(22)
                        .Bold();

                    page.Content().Column(col =>
                    {
                        col.Item().Text($"🧍 Passenger: {bp.Passenger?.PassengerName ?? "N/A"}");
                        col.Item().Text($"✈️ Flight: {bp.Passenger?.DailySchedule?.FlightMaster?.FlightNumber ?? "N/A"}");
                        col.Item().Text($"💺 Seat: {bp.Passenger?.SeatNumber ?? "N/A"}");
                        col.Item().Text($"🚪 Gate: {bp.GateNo ?? "N/A"}");
                        col.Item().Text($"🕒 Boarding Time: {bp.BoardingTime}");
                        col.Item().Text($"🧳 Luggage: {bp.LuggageWeight} kg - {bp.LuggageDetails ?? "N/A"}");

                        if (qrBytes.Length > 0)
                        {
                            col.Item().PaddingTop(15)
                                .AlignCenter()
                                .Image(qrBytes)
                                .FitWidth();
                        }
                    });

                    page.Footer()
                        .AlignCenter()
                        .Text("Have a Safe Flight ✈️")
                        .FontSize(12);
                });
            }).GeneratePdf();

            return File(pdfBytes, "application/pdf", $"BoardingPass_{bp.Passenger?.PassengerName ?? "Passenger"}.pdf");
        }
        [HttpPost("generate")]
        public async Task<ActionResult<BoardingPass>> GenerateBoardingPass([FromBody] BoardingPass request)
        {
            var passenger = await _context.Passengers
                .Include(p => p.DailySchedule)
                .ThenInclude(s => s.FlightMaster)
                .FirstOrDefaultAsync(p => p.PassengerID == request.PassengerID);

            if (passenger == null)
                return BadRequest("Invalid Passenger ID");

            var boardingPass = new BoardingPass
            {
                PassengerID = passenger.PassengerID,
                PassengerName = passenger.PassengerName,
                FlightNumber = passenger.DailySchedule?.FlightMaster?.FlightNumber ?? "N/A",
                SeatNumber = passenger.SeatNumber ?? "N/A",
                TicketNumber = passenger.PNR ?? "N/A",
                GateNo = "A1",
                IDProof = request.IDProof,
                LuggageWeight = request.LuggageWeight,
                LuggageDetails = request.LuggageDetails,
                BoardingTime = DateTime.Now.AddMinutes(30)
            };

            _context.BoardingPasses.Add(boardingPass);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetBoardingPass", new { id = boardingPass.BoardingPassID }, boardingPass);
        }

    }
}
