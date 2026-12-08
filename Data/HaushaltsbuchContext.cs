using Microsoft.EntityFrameworkCore;
using Persoenliches_Haushaltsbuch.Models;

namespace Persoenliches_Haushaltsbuch.Data
{
    public class HaushaltsbuchContext : DbContext
    {
        public HaushaltsbuchContext(DbContextOptions<HaushaltsbuchContext> options)
            : base(options)
        {
        }

        public DbSet<Buchung> Buchungen { get; set; }
    }
}