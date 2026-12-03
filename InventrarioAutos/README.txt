Sistema de Inventario de Autos

1. Descripción del proyecto

Este proyecto consiste en una API REST desarrollada con ASP.NET Core y C# para administrar el inventario de una concesionaria de autos. La aplicación utiliza SQL Server para guardar la información y Swagger para probar los endpoints.

El sistema permite consultar, registrar, actualizar y eliminar autos. También incluye validaciones para evitar datos incorrectos.

2. Tecnologías utilizadas

- C#
- ASP.NET Core Web API
- SQL Server Express
- SQL Server Management Studio (SSMS)
- Entity Framework Core
- Swagger / OpenAPI

3. Requisitos

- Visual Studio con las herramientas de desarrollo ASP.NET Core.
- SQL Server Express instalado y funcionando.
- Base de datos `InventarioAutosDB` creada.
- Paquetes de Entity Framework Core y Swashbuckle instalados.

4. Configuración de la base de datos
La conexión se configura en `appsettings.json`:

{
  "ConnectionStrings": {
    "InventarioConexion": "Server=localhost\\SQLEXPRESS;Database=InventarioAutosDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}

Esta configuración corresponde al entorno local de desarrollo. En producción se deben utilizar credenciales y configuración de seguridad apropiadas.

5. Cómo ejecutar el servidor

1. Abrir la solución en Visual Studio.
2. Confirmar que SQL Server esté funcionando.
3. Verificar la cadena de conexión en `appsettings.json`.
4. Seleccionar **Build → Build Solution**.
5. Ejecutar el proyecto con el botón verde.
6. Abrir Swagger en la dirección HTTPS que muestre el servidor, añadiendo `/swagger`.

Ejemplo local: `https://localhost:7258/swagger`.

El puerto puede cambiar dependiendo de la configuración de Visual Studio.

6. Endpoints disponibles
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/Autos` | Consulta todos los autos. |
| GET | `/api/Autos/{id}` | Consulta un auto por su ID. |
| POST | `/api/Autos` | Registra un auto nuevo. |
| PUT | `/api/Autos/{id}` | Actualiza un auto existente. |
| DELETE | `/api/Autos/{id}` | Elimina un auto si no tiene movimientos asociados. |

7. Ejemplo de registro de un auto

Solicitud: `POST /api/Autos`
{
  "idMarca": 1,
  "modelo": "Yaris",
  "año": 2022,
  "precio": 16500,
  "millaje": 18000,
  "color": "Azul",
  "estado": "Disponible"
}

Respuesta esperada: `201 Created`, con los datos del auto registrado.

8. Ejemplo de consulta

Solicitud: `GET /api/Autos`

Respuesta esperada: `200 OK`, con una lista JSON de los autos almacenados.

9. Ejemplo de actualización

Solicitud: `PUT /api/Autos/5`


{
  "idMarca": 1,
  "modelo": "Yaris",
  "año": 2022,
  "precio": 15900,
  "millaje": 19000,
  "color": "Azul",
  "estado": "Disponible"
}


Respuesta esperada: `200 OK`, si el auto existe y los datos son válidos. Se debe utilizar el ID real del auto que se desea actualizar.

10. Ejemplo de eliminación

Solicitud: `DELETE /api/Autos/5`

Respuesta esperada: `204 No Content`, si el auto existe y no tiene movimientos asociados.

Si el auto tiene movimientos registrados, el sistema debe impedir su eliminación y responder con un error de conflicto.

11. Validaciones y manejo de errores

La API comprueba que los campos requeridos tengan valores válidos. Por ejemplo, el modelo no puede estar vacío y el precio no puede ser negativo.

Códigos HTTP utilizados o previstos:

- `200 OK`: consulta o actualización exitosa.
- `201 Created`: registro exitoso.
- `204 No Content`: eliminación exitosa.
- `400 Bad Request`: datos enviados incorrectos.
- `404 Not Found`: el auto solicitado no existe.
- `409 Conflict`: no se puede eliminar un auto que tiene movimientos.
- `500 Internal Server Error`: ocurrió un error inesperado en el servidor.

12. Evidencia de pruebas

La carpeta `Evidencias` contiene las capturas de Swagger que documentan las pruebas de consulta, registro, actualización, eliminación y validaciones.

Los códigos HTTP documentados deben coincidir con los resultados observados durante las pruebas reales.

13. Variables de entorno

En el entorno de desarrollo se utiliza la cadena `InventarioConexion` definida en `appsettings.json`. Si el proyecto se ejecuta en otra computadora, hay que ajustar el nombre del servidor y la configuración de autenticación.

No se deben guardar contraseñas reales ni secretos de producción directamente en el repositorio.
