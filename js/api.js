const API = {
  async getFeedback() {
    const res = await fetch("../data/feedback-sample.json");
    return await res.json();
  },

  async postFeedback(feedback) {
    console.log("Simulated POST to server:", feedback);
    return { success: true };
  }
};

