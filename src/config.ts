// URL base para la API y el POS.
// Resuelve dinámicamente el host (localhost, 192.168.x.x, etc.) según desde dónde se conecte el usuario.

export const getBackendHost = (): string => {
  if (typeof window !== "undefined" && window.location && window.location.hostname) {
    return window.location.hostname;
  }
  return "localhost";
};

export const getApiUrl = (): string => {
  return import.meta.env.PROD 
    ? "https://tecnicosuperiorneiva.com.co/prueba_getsemani/pos/api_tienda.php" 
    : `http://${getBackendHost()}/PHP/GETSEMANI/GETSEMANI-SENA/getsemani/api_tienda.php`;
};

export const getPosUrl = (): string => {
  return import.meta.env.PROD
    ? "https://tecnicosuperiorneiva.com.co/prueba_getsemani/pos/login/index.php"
    : `http://${getBackendHost()}/PHP/GETSEMANI/GETSEMANI-SENA/getsemani/login/index.php`;
};

export const getPosLoginProcessUrl = (): string => {
  return import.meta.env.PROD
    ? "/prueba_getsemani/pos/login/procesar.php"
    : `http://${getBackendHost()}/PHP/GETSEMANI/GETSEMANI-SENA/getsemani/login/procesar.php`;
};

// Exportamos strings primitivos para total compatibilidad con React 19 y fetch
export const API_URL = getApiUrl();
export const POS_URL = getPosUrl();
export const POS_LOGIN_PROCESS = getPosLoginProcessUrl();