export function buildPrompt(input) {
  const { subject, level, duration, goals, resources, constraints } = input;

  return `
You are an expert curriculum designer. Your job is to generate a learning roadmap that is clear, structured and detailed.

### USER INPUT:
- Subject: ${subject}
- Level: ${level}
- Duration: ${duration}
- Goals: ${goals.join(", ")}
- Preferred Resources: ${resources.join(", ")}
- Constraints: ${constraints.join(", ")}

### INSTRUCTIONS:
1. Return ONLY valid JSON.
2. Do NOT include any explanation outside the JSON.
3. Follow this exact JSON structure:

{
  "title": "Roadmap Title",
  "duration": "Total duration",
  "modules": [
    {
      "name": "Module Name",
      "duration": "Time Required",
      "topics": ["topic1", "topic2"],
      "resources": [
        { "type": "video/text", "title": "Resource Name", "url": "https://..." }
      ]
    }
  ]
}

Now generate the roadmap in JSON:
`;
}
