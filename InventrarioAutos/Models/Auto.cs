using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;

namespace InventrarioAutos.Models;

[Table("AUTOS")]
public partial class Auto
{
    [Key]
    [Column("id_auto")]
    public int IdAuto { get; set; }

    [Column("id_marca")]
    public int IdMarca { get; set; }

    [Column("modelo")]
    [StringLength(100)]
    [Unicode(false)]
    public string Modelo { get; set; } = null!;

    [Column("año")]
    public int Año { get; set; }

    [Column("precio", TypeName = "decimal(10, 2)")]
    public decimal Precio { get; set; }

    [Column("millaje")]
    public int Millaje { get; set; }

    [Column("color")]
    [StringLength(50)]
    [Unicode(false)]
    public string Color { get; set; } = null!;

    [Column("estado")]
    [StringLength(30)]
    [Unicode(false)]
    public string Estado { get; set; } = null!;

    [Column("ImagenUrl")]
    [StringLength(500)]
    public string? ImagenUrl { get; set; }

    [ForeignKey("IdMarca")]
    [InverseProperty("Autos")]
    [ValidateNever]
    public virtual Marca IdMarcaNavigation { get; set; } = null!;

    [InverseProperty("IdAutoNavigation")]
    public virtual ICollection<Movimiento> Movimientos { get; set; } = new List<Movimiento>();
}
