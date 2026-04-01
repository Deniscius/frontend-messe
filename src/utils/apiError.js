export function getApiErrorMessage(error, fallback = "Une erreur est survenue") {
  if (!error) return fallback;

  const responseData = error.response?.data;

  if (typeof responseData === "string" && responseData.trim()) {
    return responseData;
  }

  if (typeof responseData?.message === "string" && responseData.message.trim()) {
    return responseData.message;
  }

  if (typeof responseData?.error === "string" && responseData.error.trim()) {
    return responseData.error;
  }

  if (Array.isArray(responseData?.errors) && responseData.errors.length > 0) {
    const firstError = responseData.errors[0];
    if (typeof firstError === "string") return firstError;
    if (typeof firstError?.message === "string") return firstError.message;
  }

  if (error.code === "ECONNABORTED") {
    return "La requête a expiré. Veuillez réessayer.";
  }

  if (error.message === "Network Error") {
    return "Impossible de joindre le serveur.";
  }

  return fallback;
}