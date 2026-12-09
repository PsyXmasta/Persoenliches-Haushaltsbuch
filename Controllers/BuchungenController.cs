using Microsoft.AspNetCore.Mvc;
using Persoenliches_Haushaltsbuch.Data;
using Persoenliches_Haushaltsbuch.Models;

namespace Persoenliches_Haushaltsbuch.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BuchungenController : ControllerBase
    {
        private readonly HaushaltsbuchContext _context;

        public BuchungenController(HaushaltsbuchContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(_context.Buchungen.ToList());
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var buchung = _context.Buchungen.Find(id);

            if (buchung == null)
            {
                return NotFound();
            }

            return Ok(buchung);
        }

        [HttpPost]
        public IActionResult Create(Buchung buchung)
        {
            _context.Buchungen.Add(buchung);
            _context.SaveChanges();

            return CreatedAtAction(
                nameof(GetById),
                new { id = buchung.Id },
                buchung);
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, Buchung buchung)
        {
            if (id != buchung.Id)
            {
                return BadRequest();
            }

            var vorhandeneBuchung = _context.Buchungen.Find(id);

            if (vorhandeneBuchung == null)
            {
                return NotFound();
            }

            vorhandeneBuchung.Datum = buchung.Datum;
            vorhandeneBuchung.Beschreibung = buchung.Beschreibung;
            vorhandeneBuchung.Betrag = buchung.Betrag;
            vorhandeneBuchung.Kategorie = buchung.Kategorie;
            vorhandeneBuchung.Typ = buchung.Typ;

            _context.SaveChanges();

            return NoContent();
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var buchung = _context.Buchungen.Find(id);

            if (buchung == null)
            {
                return NotFound();
            }

            _context.Buchungen.Remove(buchung);
            _context.SaveChanges();

            return NoContent();
        }
    }
}