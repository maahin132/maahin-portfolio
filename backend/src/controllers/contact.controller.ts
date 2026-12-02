
import type { Request, Response } from "express";
import { prisma } from "../config/prisma";

export const createContactMessage = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { name, email, subject, message } = req.body;

    // Basic validation
    if (!name || !email || !subject || !message) {
      res.status(400).json({
        success: false,
        message: "All fields are required."
      });
      return;
    }

    // Save message in database
    const contactMessage = await prisma.contactMessage.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject.trim(),
        message: message.trim()
      }
    });

    res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!",
      data: {
        id: contactMessage.id,
        createdAt: contactMessage.createdAt
      }
    });
  } catch (error) {
    console.error("Contact message error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later."
    });
  }
};
