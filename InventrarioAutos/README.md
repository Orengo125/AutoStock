
# AutoStock - Sistema de Inventario de Autos

## Descripción
AutoStock es un sistema web desarrollado para registrar, consultar, actualizar y eliminar vehículos de un inventario. Permite visualizar información como modelo, marca, año, precio, millaje, color y estado del vehículo.

## Tecnologías utilizadas
- ASP.NET Core Web API
- C#
- Entity Framework Core
- SQL Server
- HTML
- CSS
- JavaScript
- Git y GitHub

## Arquitectura
El sistema utiliza una arquitectura cliente-servidor. El Front-End se comunica con el Back-End mediante una API REST, que utiliza Entity Framework Core para acceder a la base de datos SQL Server.

## Funcionalidades
- Registrar vehículos.
- Consultar el inventario.
- Ver detalles de cada vehículo.
- Editar información.
- Eliminar vehículos.
- Buscar y filtrar vehículos.
- Consultar estadísticas del inventario.
- Subir imágenes de vehículos.

## Endpoints principales

| Método | Endpoint | Función |
|---|---|---|
| GET | /api/Autos | Consultar vehículos |
| GET | /api/Autos/{id} | Consultar un vehículo |
| POST | /api/Autos | Registrar vehículo |
| PUT | /api/Autos/{id} | Actualizar vehículo |
| DELETE | /api/Autos/{id} | Eliminar vehículo |
| POST | /api/Autos/{id}/imagen | Subir imagen |

## Base de datos
Nombre: InventarioAutosDB

Motor: SQL Server

La conexión debe configurarse localmente mediante la cadena de conexión InventarioConexion.

## Ejecución del proyecto
1. Abrir InventarioAutosAPI en Visual Studio.
2. Configurar la conexión a SQL Server.
3. Verificar que SQL Server esté funcionando.
4. Ejecutar el proyecto desde Visual Studio.
5. Abrir la dirección local que proporciona Visual Studio.

## Seguridad
- Uso de Entity Framework Core para las consultas a la base de datos.
- Validación de los datos recibidos.
- Validación del formato y tamaño de las imágenes.
- Uso de textContent para mostrar texto de forma segura.
- Las credenciales y configuraciones locales no deben publicarse en GitHub.

## Autor
Proyecto académico desarrollado como parte de un curso universitario.
