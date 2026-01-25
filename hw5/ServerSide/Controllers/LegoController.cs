using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ServerSide.Models;
using ServerSide.Repositories;

namespace ServerSide.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class LegoController : ControllerBase
    {
        private readonly ILegoRepository _repository;

        public LegoController(ILegoRepository repository)
        {
            _repository = repository;
        }

        // GET: api/lego
        [HttpGet]
        public ActionResult<List<LegoSet>> GetAll()
        {
            var legoSets = _repository.GetAll();
            return Ok(legoSets);
        }

        // POST: api/lego
        [HttpPost]
        public ActionResult<LegoSet> Add([FromBody] LegoSet legoSet)
        {
            if (string.IsNullOrWhiteSpace(legoSet.Name))
            {
                return BadRequest(new { message = "Name is required" });
            }

            if (legoSet.Price <= 0)
            {
                return BadRequest(new { message = "Price must be greater than 0" });
            }

            var addedSet = _repository.Add(legoSet);
            return Ok(addedSet);
        }

        // DELETE: api/lego/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var success = _repository.Delete(id);
            
            if (!success)
            {
                return NotFound(new { message = $"Lego set with ID {id} not found" });
            }

            return Ok(new { message = "Lego set deleted successfully" });
        }
    }
}
