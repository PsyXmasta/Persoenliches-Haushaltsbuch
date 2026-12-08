namespace Persoenliches_Haushaltsbuch.Models
{
    public class Buchung
    {
        public int Id { get; set; }

        public DateOnly Datum { get; set; }

        public string Beschreibung { get; set; } = string.Empty;

        public decimal Betrag { get; set; }

        public string Kategorie { get; set; } = string.Empty;

        public string Typ { get; set; } = string.Empty;
    }
}