const mapAuthError = (msg: string) => {
  if (!msg) return "Ocurrió un error inesperado";

  if (msg.includes("Credentials are not valid")) {
    return "Email o contraseña incorrectos";
  }

  if (msg.includes("Duplicate key error")) {
    try {
      const match = msg.match(/\{.*\}/);
      if (match) {
        const duplicatedFields = JSON.parse(match[0]);

        if (duplicatedFields.email) {
          return "El email ya está registrado";
        }

        if (duplicatedFields.username) {
          return "El usuario ya está registrado";
        }
      }
    } catch {
      return "Ya existe un registro con estos datos";
    }
  }

  return "Ocurrió un error inesperado";
};

export default mapAuthError;
