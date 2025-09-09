using AngularApp.Server.Data;
using AngularApp.Server.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AngularApp.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TiendaController : ControllerBase
    {

        private readonly ServerDbContext _context;

        public TiendaController(ServerDbContext context)
        {
            _context = context;
        }

        // GET: api/Proveedor
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TiendaModel>>> GetTienda()
        {
            return await _context.Tienda.ToListAsync();
        }

        // GET: api/Proveedor/5
        [HttpGet("{id}")]
        public async Task<ActionResult<TiendaModel>> GetTiendaModel(int id)
        {
            var tiendaModel = await _context.Tienda.FindAsync(id);

            if (tiendaModel == null)
            {
                return NotFound();
            }

            return tiendaModel;
        }

        // PUT: api/Proveedor/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutTiendaModel(int id, TiendaModel tiendaModel)
        {
            if (id != tiendaModel.Id)
            {
                return BadRequest(); //500
            }

            _context.Entry(tiendaModel).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TiendaModelExists(id))
                {
                    return NotFound(); //404
                }
                else
                {
                    throw; // 500
                }
            }

            return Ok(tiendaModel);  //200
        }

        // POST: api/Proveedor
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<TiendaModel>> PostTiendaModel(TiendaModel tiendaModel)
        {
            _context.Tienda.Add(tiendaModel);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetTiendaModel", new { id = tiendaModel.Id }, tiendaModel);
        }

        // DELETE: api/Proveedor/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTiendaModel(int id)
        {
            var tiendaModel = await _context.Tienda.FindAsync(id);
            if (tiendaModel == null)
            {
                return NotFound();
            }

            _context.Tienda.Remove(tiendaModel);
            await _context.SaveChangesAsync();

            return Ok(id);
        }

        private bool TiendaModelExists(int id)
        {
            return _context.Tienda.Any(e => e.Id == id);
        }
    }
}
