# Base de Datos – Documentación

Usamos **Prisma** como ORM y **SQLite** como proveedor de la base de datos.  

Los modelos definidos en `schema.prisma` son:  

- `User`  
- `UserRole` (enum)  
- `Product`  
- `Category`  
- `Image`  
- `Order`  
- `OrderItems`  

---

## Relaciones entre modelos  

Para representar relaciones:  
- `->` relación **uno a uno**  
- `--->` relación **uno a muchos**  
- `<-->` relación **muchos a muchos**

### Esquema de relaciones

- `User` -> `UserRole`  
- `User` ---> `Order`  
- `Product` ---> `Image`  
- `Product` <--> `Category`  
- `Order` ---> `OrderItems`  
- `OrderItems` -> `Product`  

---

## Esquema de creación por entidad

### User
Campos requeridos para crear un usuario:  
- `firstName` – nombre  
- `lastName` – apellido  
- `email` – correo electrónico (único)  
- `password` – contraseña  

### Product
Campos requeridos para crear un producto:  
- `name` – nombre  
- `description` – descripción  
- `stock` – cantidad disponible  
- `price` – precio  
- `category` – categorías asociadas (relación N:M)  

### Category
Campos requeridos para crear una categoría:  
- `name` – nombre de la categoría  

### Image
Campos requeridos para crear una imagen:  
- `url` – dirección de la imagen  
- `productId` – ID del producto al que pertenece  

### Order
Campos requeridos para crear una orden:  
- `userId` – usuario que la crea  
- `items` – lista de productos incluidos en la orden  

### OrderItems
Campos requeridos para crear un ítem dentro de una orden:  
- `productId` – producto seleccionado  
- `quantity` – cantidad solicitada  

---

## Notas y convenciones

- Los campos `createdAt` y `updatedAt` son automáticos en todas las entidades que los incluyen.  
- Las relaciones N:M (`Product` <--> `Category`) se manejan de forma **implícita**: Prisma crea la tabla intermedia automáticamente.  
- Si en el futuro se necesitan metadatos en la relación (por ejemplo, prioridad de producto dentro de categoría), deberá pasarse a una relación **explícita** (`ProductCategory`).  

---



# Hecho
- schema de la db
- 

# Por hacer
1. autenticacion
2. 
3. 



