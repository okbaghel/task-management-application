import { signupService, loginService } from "../services/auth.service.js";

export const signupController = async (req) => {
  try {
    const body = await req.json();

    const { user, token } = await signupService(body);

    return new Response(JSON.stringify({ user }), {
      status: 201,
      headers: {
        "Set-Cookie": `token=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=604800`,
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err.message,
        ...(process.env.NODE_ENV !== "production" ? { stack: err.stack } : {}),
      }),
      { status: 400 }
    );
  }
};



export const loginController = async (req) => {
  try {
    const body = await req.json();

    const { user, token } = await loginService(body);

    return new Response(JSON.stringify({ user }), {
      status: 200,
      headers: {
        "Set-Cookie": `token=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=604800`,
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err.message,
        ...(process.env.NODE_ENV !== "production" ? { stack: err.stack } : {}),
      }),
      { status: 400 }
    );
  }
};