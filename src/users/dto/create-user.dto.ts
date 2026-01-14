// ============================================================================
// DTO PARA CREAR USUARIO (Create User DTO)
// ============================================================================
// DTO = Data Transfer Object (Objeto de Transferencia de Datos)
// Define la estructura de los datos que se esperan al crear un nuevo usuario.
// Solo incluye los campos que el usuario debe proporcionar, NO incluye:
// - id: se genera automáticamente
// - createdAt/updatedAt: se generan automáticamente
// - roles/isActive: tienen valores por defecto
// ============================================================================

export class CreateUserDto {
    // Nombre completo del usuario (requerido)
    name: string;

    // Correo electrónico del usuario (requerido, debe ser único)
    email: string;

    // Contraseña del usuario (requerida, será hasheada antes de guardar)
    password: string;
}
