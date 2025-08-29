import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    // Obtenemos los datos enviados en el body
    const body = await request.json();
    const { name, email, password } = body;

    // Validación: verificar que todos los campos estén presentes
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    // Validación: formato de correo electrónico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Formato de correo electrónico no válido" },
        { status: 400 }
      );
    }

    // Validación: longitud mínima de contraseña
    if (password.length < 8) {
      return NextResponse.json(
        { error: "La contraseña debe tener al menos 8 caracteres." },
        { status: 400 }
      );
    }

    // Simulación de un retraso en el procesamiento (por ejemplo, acceso a BD)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Registro simulado (en un caso real se guardaría en una base de datos)
    console.log("Registro simulado realizado correctamente para:", {
      name,
      email,
    });

    // Respuesta exitosa de creación de cuenta
    return NextResponse.json(
      {
        message: "Cuenta creada exitosamente",
        user: { name, email },
      },
      { status: 201 }
    );
  } catch (error) {
    // Manejo de errores inesperados en el servidor
    console.error("Error en la API de registro:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
