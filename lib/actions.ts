"use server";

import { auth } from "@/app/auth";
import { parseServerActionRequest } from "./utils";
import slugify from "slugify";
import { writeClient } from "@/sanity/lib/write-client";

export const createPitch = async (state: any, form: FormData, pitch: string) => {
    const session = await auth();
    if (!session) {
        return parseServerActionRequest({ error: "Not signed in", status: "ERROR" });
    }

    const {title, description, category, link } = Object.fromEntries(
        Array.from(form).filter(([key]) => key !== "pitch")
    )

    const slug = slugify(title as string, { lower: true, strict: true });

    try {
        const startup = {
            title,
            description,
            category,
            image: link,
            pitch,
            slug: {
                _type: "slug",
                current: slug,
            },
            author: {
                _type: "reference",
                _ref: session?.id,
            },
            createdAt: new Date().toISOString(),
        }

        const result = await writeClient.create({
            _type: "startup",
            ...startup,
        });

        return parseServerActionRequest({ ...result, error: "", status: "SUCCESS" });
    } catch (error) {
        console.error("Error creating pitch:", error);
        return parseServerActionRequest({ error: JSON.stringify(error), status: "ERROR" });
    }
}