import { FastifyInstance } from "fastify";
import z, { email } from "zod";
import { FastifyTypedInstance } from "./types";
import { randomUUID } from "node:crypto";

interface User {
  id: string;
  name: string;
  email: string;
}

const users: User[] = [];

export async function routes(app: FastifyTypedInstance) {
  app.get(
    "/users",
    {
      schema: {
        tags: ["users"],
        description: "List users",
        response: {
          200: z.array(
            z.object({
              id: z.string(),
              name: z.string(),
              email: z.string(),
            })
          ),
        },
      },
    },
    async () => {
      return users;
    }
  );

  app.post(
    "/users",
    {
      schema: {
        tags: ["users"],
        description: "Created a new user",
        body: z.object({
          name: z.string(),
          email: z.email(),
        }),
        response: {
          201: z.null().describe("User created"),
        },
      },
    },
    async (request, reply) => {
      const { email, name } = request.body;

      users.push({
        id: randomUUID(),
        name,
        email,
      });
      return reply.status(201).send();
    }
  );
}
