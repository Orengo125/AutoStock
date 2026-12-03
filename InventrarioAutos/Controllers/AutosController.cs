
using InventrarioAutos.Models;
using InventrarioAutos.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace InventarioAutosAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AutosController : ControllerBase
    {
        private readonly InventarioContext _context;

        private readonly IWebHostEnvironment _environment;

        public AutosController(
    InventarioContext context,
    IWebHostEnvironment environment)
        {
            _context = context;
            _environment = environment;
        }

        // GET: api/autos
        [HttpGet]
        public async Task<IActionResult> ObtenerAutos()
        {
            try
            {
                var autos = await _context.Autos
                .AsNoTracking()
                .Include(a => a.IdMarcaNavigation)
                .ToListAsync();

                return Ok(autos);

            }

            catch (Exception)
            {
                return StatusCode(
                    500,
                    new { mensaje = "Error al consultar los autos." }
                );
            }
        }
            // GET: api/autos/1
            [HttpGet("{id:int}")]
            public async Task<IActionResult> ObtenerAuto(int id)
            {
            var auto = await _context.Autos
            .AsNoTracking()
            .Include(a => a.IdMarcaNavigation)
            .FirstOrDefaultAsync(a => a.IdAuto == id);

            if (auto == null)
                    return NotFound(new { mensaje = "Auto no encontrado." });

                return Ok(auto);
            }

            // POST: api/autos
            [HttpPost]
            public async Task<IActionResult> CrearAuto([FromBody] Auto auto)
            {
            ModelState.Remove("IdMarcaNavigation");
            ModelState.Remove("Movimientos");

            if (!ModelState.IsValid)
                return BadRequest(ModelState);


            if (auto.IdMarca <= 0)
                return BadRequest(new { mensaje = "idMarca debe ser mayor que cero." });

            if (string.IsNullOrWhiteSpace(auto.Modelo))
                return BadRequest(new { mensaje = "El modelo es obligatorio." });

            if (string.IsNullOrWhiteSpace(auto.Color))
                return BadRequest(new { mensaje = "El color es obligatorio." });

            if (auto.Precio < 0)
                return BadRequest(new { mensaje = "El precio no puede ser negativo." });

            if (auto.Millaje < 0)
                return BadRequest(new { mensaje = "El millaje no puede ser negativo." });

            if (auto.Año < 1886 || auto.Año > DateTime.Now.Year + 1)
                return BadRequest(new { mensaje = "El año del auto no es válido." });

            if (string.IsNullOrWhiteSpace(auto.Estado) ||
                !new[] { "Disponible", "Vendido", "Reservado", "Mantenimiento" }
                    .Contains(auto.Estado))
            {
                return BadRequest(new { mensaje = "El estado del auto no es válido." });
            }


            bool marcaExiste = await _context.Marcas
                    .AnyAsync(m => m.IdMarca == auto.IdMarca);

                if (!marcaExiste)
                    return BadRequest(new { mensaje = "La marca indicada no existe." });

                auto.IdAuto = 0;

                _context.Autos.Add(auto);
                await _context.SaveChangesAsync();

                return CreatedAtAction(
                    nameof(ObtenerAuto),
                    new { id = auto.IdAuto },
                    auto);
            }

            // PUT: api/autos/1
            [HttpPut("{id:int}")]
            public async Task<IActionResult> ActualizarAuto(
                int id, [FromBody] Auto datos)
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                if (id <= 0 ||
                    datos.IdMarca <= 0 ||
                    string.IsNullOrWhiteSpace(datos.Modelo) ||
                    string.IsNullOrWhiteSpace(datos.Color) ||
                    datos.Precio < 0 ||
                    datos.Millaje < 0 ||
                    datos.Año < 1886 ||
                    datos.Año > DateTime.Now.Year + 1)
                {
                    return BadRequest(new
                    {
                        mensaje = "Verifica los campos del auto."
                    });
                }

                var auto = await _context.Autos.FindAsync(id);

                if (auto == null)
                    return NotFound(new { mensaje = "Auto no encontrado." });

                bool marcaExiste = await _context.Marcas
                    .AnyAsync(m => m.IdMarca == datos.IdMarca);

                if (!marcaExiste)
                    return BadRequest(new { mensaje = "La marca indicada no existe." });

                auto.IdMarca = datos.IdMarca;
                auto.Modelo = datos.Modelo;
                auto.Año = datos.Año;
                auto.Precio = datos.Precio;
                auto.Millaje = datos.Millaje;
                auto.Color = datos.Color;
                auto.Estado = datos.Estado;

                await _context.SaveChangesAsync();

                return Ok(auto);
            }

        // POST: api/autos/1/imagen
        [HttpPost("{id:int}/imagen")]
        public async Task<IActionResult> SubirImagen(
            int id, [FromForm] IFormFile imagen)
        {
            var auto = await _context.Autos.FindAsync(id);

            if (auto == null)
                return NotFound(new { mensaje = "Auto no encontrado." });

            if (imagen == null || imagen.Length == 0)
                return BadRequest(new { mensaje = "Debes seleccionar una imagen." });

            if (imagen.Length > 5 * 1024 * 1024)
                return BadRequest(new { mensaje = "La imagen no puede superar 5 MB." });

            var extensionesPermitidas = new[] { ".jpg", ".jpeg", ".png", ".webp" };
            var extension = Path.GetExtension(imagen.FileName).ToLowerInvariant();

            if (!extensionesPermitidas.Contains(extension))
                return BadRequest(new { mensaje = "Formato no permitido. Usa JPG, PNG o WEBP." });

            var tiposPermitidos = new[]
            {
        "image/jpeg",
        "image/png",
        "image/webp"
    };

            if (!tiposPermitidos.Contains(imagen.ContentType.ToLowerInvariant()))
                return BadRequest(new { mensaje = "El tipo de imagen no es válido." });

            var carpeta = Path.Combine(
                _environment.WebRootPath ?? "wwwroot",
                "uploads");

            Directory.CreateDirectory(carpeta);

            var nombreArchivo = $"{Guid.NewGuid()}{extension}";
            var rutaCompleta = Path.Combine(carpeta, nombreArchivo);

            await using (var stream = new FileStream(rutaCompleta, FileMode.Create))
            {
                await imagen.CopyToAsync(stream);
            }

            auto.ImagenUrl = $"/uploads/{nombreArchivo}";

            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensaje = "Imagen guardada correctamente.",
                imagenUrl = auto.ImagenUrl
            });
        }

        // DELETE: api/autos/1
        [HttpDelete("{id:int}")]
            public async Task<IActionResult> EliminarAuto(int id)
            {
                var auto = await _context.Autos.FindAsync(id);

                if (auto == null)
                    return NotFound(new { mensaje = "Auto no encontrado." });

                bool tieneMovimientos = await _context.Movimientos
                    .AnyAsync(m => m.IdAuto == id);

                if (tieneMovimientos)
                {
                    return Conflict(new
                    {
                        mensaje = "No se puede eliminar el auto porque tiene movimientos registrados."
                    });
                }

                _context.Autos.Remove(auto);
                await _context.SaveChangesAsync();

                return NoContent();
            }

        }
    }

