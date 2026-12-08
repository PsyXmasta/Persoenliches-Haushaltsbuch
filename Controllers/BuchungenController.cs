using Microsoft.AspNetCore.Mvc;
using Persoenliches_Haushaltsbuch.Data;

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
    }
}