import Ajv from "ajv";

const ajv = new Ajv({
  allErrors: true,
});

const stringList = {
  type: "array",
  maxItems: 20,
  uniqueItems: true,

  items: {
    type: "string",
    minLength: 1,
    maxLength: 200,
  },
};

const formSchema = {
  type: "object",

  additionalProperties: false,

  required: [
    "subject",
    "level",
    "duration",
    "goals",
    "resources",
    "constraints",
  ],

  properties: {
    subject: {
      type: "string",
      minLength: 1,
      maxLength: 120,
      pattern: "\\S",
    },

    level: {
      enum: [
        "Beginner",
        "Intermediate",
        "Advanced",
      ],
    },

    duration: {
      enum: [
        "1 Month",
        "3 Months",
        "6 Months",
        "12 Months",
      ],
    },

    goals: stringList,
    resources: stringList,
    constraints: stringList,
  },
};

const roadmapSchema = {
  type: "object",

  additionalProperties: false,

  required: [
    "title",
    "duration",
    "modules",
  ],

  properties: {
    title: {
      type: "string",
      minLength: 1,
      maxLength: 250,
    },

    duration: {
      type: "string",
      minLength: 1,
      maxLength: 100,
    },

    modules: {
      type: "array",
      minItems: 1,
      maxItems: 30,

      items: {
        type: "object",

        additionalProperties: false,

        required: [
          "name",
          "duration",
          "topics",
          "resources",
        ],

        properties: {
          name: {
            type: "string",
            minLength: 1,
            maxLength: 250,
          },

          duration: {
            type: "string",
            minLength: 1,
            maxLength: 100,
          },

          topics: {
            type: "array",
            minItems: 1,
            maxItems: 50,

            items: {
              type: "string",
              minLength: 1,
              maxLength: 500,
            },
          },

          resources: {
            type: "array",
            maxItems: 20,

            items: {
              type: "object",

              additionalProperties: false,

              required: [
                "type",
                "title",
                "url",
              ],

              properties: {
                type: {
                  type: "string",
                  maxLength: 50,
                },

                title: {
                  type: "string",
                  minLength: 1,
                  maxLength: 300,
                },

                url: {
                  type: "string",
                  maxLength: 2048,
                  pattern: "^https?://",
                },
              },
            },
          },
        },
      },
    },
  },
};

const validateForm = ajv.compile(formSchema);

export const validateRoadmapJSON =
  ajv.compile(roadmapSchema);

export const validateGenerationInput = (
  req,
  res,
  next
) => {
  if (!validateForm(req.body)) {
    return res.status(400).json({
      message: "Invalid roadmap generation information.",
      errors: validateForm.errors,
    });
  }

  next();
};

export const validateSaveInput = (
  req,
  res,
  next
) => {
  const { roadmap, formInput } = req.body || {};

  if (!validateForm(formInput)) {
    return res.status(400).json({
      message: "Invalid roadmap form information.",
    });
  }

  if (!validateRoadmapJSON(roadmap)) {
    return res.status(400).json({
      message: "Invalid roadmap structure.",
    });
  }

  next();
};