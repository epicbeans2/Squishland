export async function onRequestPost(context) {
	const formData = await context.request.formData();
	const idea = fformData.get ("idea");
	const id - Date.now().toString();
	await context.env.IDEAS.put(id, idea);
	return new Response("lmao your idea was just GOINKED by the idea eaterer >:)", { status: 200});
}