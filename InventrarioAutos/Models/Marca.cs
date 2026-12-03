using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace InventrarioAutos.Models;

[Table("MARCAS")]
[Index("Nombre", Name = "UQ__MARCAS__72AFBCC63C3005E8", IsUnique = true)]
public partial class Marca
{
    [Key]
    [Column("id_marca")]
    public int IdMarca { get; set; }

    [Column("nombre")]
    [StringLength(100)]
    [Unicode(false)]
    public string Nombre { get; set; } = null!;

    [InverseProperty("IdMarcaNavigation")]
    public virtual ICollection<Auto> Autos { get; set; } = new List<Auto>();
}
