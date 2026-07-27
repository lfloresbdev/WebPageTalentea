import { useState, useEffect } from "react";

const GOOGLE_SHEETS_URL = import.meta.env.VITE_GOOGLE_SHEETS_URL;
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const TIPOS_PERMITIDOS = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export function UsarFormularioLanding() {
  const [step, setStep] = useState(1);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [areaInteres, setAreaInteres] = useState("");
  const [cv, setCv] = useState(null);
  const [loading, setLoading] = useState(false);
  const [subiendoCv, setSubiendoCv] = useState(false);
  const [error, setError] = useState(null);
  const [exito, setExito] = useState(false);

  const reiniciar = () => {
    setStep(1);
    setNombre("");
    setEmail("");
    setTelefono("");
    setAreaInteres("");
    setCv(null);
    setError(null);
    setExito(false);
  };

  useEffect(() => {
    if (!exito) return;
    const timer = setTimeout(reiniciar, 10000);
    return () => clearTimeout(timer);
  }, [exito]);

  const manejarArchivo = (file) => {
    setError(null);
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      setError("El archivo no debe superar los 5MB");
      return;
    }

    if (!TIPOS_PERMITIDOS.includes(file.type)) {
      setError("Solo se aceptan PDF y Word (.doc / .docx)");
      return;
    }

    setCv({ archivo: file, nombre: file.name });
  };

  const quitarCv = () => setCv(null);

  const validarPaso = (paso) => {
    if (paso === 1) {
      if (!nombre.trim() || !email.trim()) {
        setError("Nombre y correo son obligatorios");
        return false;
      }
      if (nombre.trim().split(/\s+/).length < 3) {
        setError("Ingresa nombre y apellidos");
        return false;
      }
      return true;
    }
    if (paso === 2) {
      if (!areaInteres) {
        setError("Selecciona un área de interés");
        return false;
      }
      return true;
    }
    return true;
  };

  const siguientePaso = () => {
    setError(null);
    if (!validarPaso(step)) return;
    setStep((s) => Math.min(s + 1, 3));
  };

  const pasoAnterior = () => {
    setError(null);
    setStep((s) => Math.max(s - 1, 1));
  };

  const subirCvCloudinary = async (file) => {
    setSubiendoCv(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/upload`,
      { method: "POST", body: formData }
    );

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error?.message || "Error al subir el CV");
    }

    const data = await res.json();
    return { url: data.secure_url, nombre: file.name };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validarPaso(step)) return;

    setLoading(true);
    setError(null);

    try {
      let cvUrl = null;
      let cvNombre = null;

      if (cv) {
        const resultado = await subirCvCloudinary(cv.archivo);
        cvUrl = resultado.url;
        cvNombre = resultado.nombre;
      }

      const payload = { nombre, email, telefono, areaInteres };
      if (cvUrl) {
        payload.cvUrl = cvUrl;
        payload.cvNombre = cvNombre;
      }

      await fetch(GOOGLE_SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "text/plain" },
      });

      setExito(true);
    } catch (err) {
      setError(err.message || "Ocurrió un error al enviar. Intenta de nuevo.");
    } finally {
      setLoading(false);
      setSubiendoCv(false);
    }
  };

  return {
    step, setStep,
    nombre, setNombre,
    email, setEmail,
    telefono, setTelefono,
    areaInteres, setAreaInteres,
    cv,
    manejarArchivo, quitarCv,
    loading, subiendoCv, error, setError, exito,
    handleSubmit, reiniciar,
    siguientePaso, pasoAnterior,
  };
}
