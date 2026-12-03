using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace InventrarioAutos.Models;

[Table("MOVIMIENTOS")]
public partial class Movimiento
{
    [Key]
    [Column("id_movimiento")]
    public int IdMovimiento { get; set; }

    [Column("id_auto")]
    public int IdAuto { get; set; }

    [Column("id_usuario")]
    public int IdUsuario { get; set; }

    [Column("tipo_movimiento")]
    [StringLength(50)]
    [Unicode(false)]
    public string TipoMovimiento { get; set; } = null!;

    [Column("fecha", TypeName = "datetime")]
    public DateTime Fecha { get; set; }

    [Column("descripcion")]
    [StringLength(255)]
    [Unicode(false)]
    public string? Descripcion { get; set; }

    [ForeignKey("IdAuto")]
    [InverseProperty("Movimientos")]
    public virtual Auto IdAutoNavigation { get; set; } = null!;

    [ForeignKey("IdUsuario")]
    [InverseProperty("Movimientos")]
    public virtual Usuario IdUsuarioNavigation { get; set; } = null!;
}
