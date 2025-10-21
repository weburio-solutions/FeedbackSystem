using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace ProductAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FeedbackController : ControllerBase
    {
        private static List<FeedbackModel> feedbacks = new List<FeedbackModel>();

        [HttpGet]
        public IActionResult GetFeedback()
        {
            return Ok(feedbacks);
        }

        [HttpPost]
        public IActionResult AddFeedback([FromBody] FeedbackModel model)
        {
            if (model == null || string.IsNullOrWhiteSpace(model.Message))
                return BadRequest();

            feedbacks.Add(model);
            return Ok(new { success = true });
        }
    }

    public class FeedbackModel
    {
        public string Name { get; set; }
        public string Message { get; set; }
        public int Rating { get; set; }
    }
}
