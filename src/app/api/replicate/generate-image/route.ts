import { NextResponse } from "next/server";
import Replicate from "replicate";
import { ImageGenerationRequest } from "../../../lib/types";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export async function POST(request: Request) {
  if (!process.env.REPLICATE_API_TOKEN) {
    return NextResponse.json(
      { error: "Token de API de Replicate no configurado. Por favor, configura REPLICATE_API_TOKEN en las variables de entorno." },
      { status: 500 }
    );
  }

  try {
    const body: ImageGenerationRequest = await request.json();
    
    // Validar que el prompt esté presente
    if (!body.prompt || body.prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "El prompt es requerido" },
        { status: 400 }
      );
    }

    // Validar longitud del prompt
    if (body.prompt.length > 1000) {
      return NextResponse.json(
        { error: "El prompt no puede exceder 1000 caracteres" },
        { status: 400 }
      );
    }

    const output = await replicate.run(
      "stability-ai/stable-diffusion:db21e45d3f7023abc2a46ee38a23973f6dce16bb082a930b0c49861f96d1e5bf",
      {
        input: {
          prompt: body.prompt,
          negative_prompt: body.negativePrompt || "",
          image_dimensions: body.imageDimensions || "512x512",
          num_outputs: body.numOutputs || 1,
          num_inference_steps: body.numInferenceSteps || 50,
          guidance_scale: body.guidanceScale || 7.5,
          scheduler: body.scheduler || "DPMSolverMultistep",
        },
      }
    );

    if (!output || !Array.isArray(output) || output.length === 0) {
      return NextResponse.json(
        { error: "No se pudo generar la imagen. Intenta con un prompt diferente." },
        { status: 500 }
      );
    }

    return NextResponse.json({ output }, { status: 200 });
  } catch (error) {
    console.error("Error from Replicate API:", error);
    
    // Manejar diferentes tipos de errores
    if (error instanceof Error) {
      if (error.message.includes("rate limit")) {
        return NextResponse.json(
          { error: "Límite de solicitudes excedido. Por favor, espera un momento antes de intentar de nuevo." },
          { status: 429 }
        );
      }
      
      if (error.message.includes("authentication")) {
        return NextResponse.json(
          { error: "Error de autenticación con la API. Verifica tu token de Replicate." },
          { status: 401 }
        );
      }
      
      if (error.message.includes("network") || error.message.includes("fetch")) {
        return NextResponse.json(
          { error: "Error de conexión. Verifica tu conexión a internet e intenta de nuevo." },
          { status: 503 }
        );
      }
    }
    
    return NextResponse.json(
      { error: "Error interno del servidor. Por favor, intenta de nuevo más tarde." },
      { status: 500 }
    );
  }
}
