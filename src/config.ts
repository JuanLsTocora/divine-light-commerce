// URL base para la API y el POS.

export const API_URL = import.meta.env.PROD 
  ? "https://tecnicosuperiorneiva.com.co/prueba_getsemani/pos/api_tienda.php" 
  : "http://localhost/PHP/GETSEMANI/GETSEMANI-SENA/getsemani/api_tienda.php";

export const POS_URL = import.meta.env.PROD
  ? "https://tecnicosuperiorneiva.com.co/prueba_getsemani/pos/login/index.php"
  : "http://localhost/PHP/GETSEMANI/GETSEMANI-SENA/getsemani/login/index.php";

export const POS_LOGIN_PROCESS = import.meta.env.PROD
  ? "/prueba_getsemani/pos/login/procesar.php"
  : "http://localhost/PHP/GETSEMANI/GETSEMANI-SENA/getsemani/login/procesar.php";
