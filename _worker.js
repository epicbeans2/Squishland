export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Handle the form submission
    if (url.pathname === "/submit-idea" && request.method === "POST") {
      const formData = await request.formData();
      const idea = formData.get("idea");
      const id = Date.now().toString();

      // Saves to your lowercase "ideas" KV binding
      await env.ideas.put(id, idea);

      return new Response("lmao your idea was just GOINKED by the idea eaterer >:)", {
        status: 200
      });
    }

    // Load your normal HTML/CSS website files for everything else
    return env.ASSETS.fetch(request);
  }
};
