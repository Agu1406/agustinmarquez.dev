package ev3.ut6_pooavanzadaestructuras.u08examenes.practicas.madridcesjuanpablosegundoext5.pendiente.ejercicio_1;

/**
 * Clase que representa a un cliente del restaurante
 */
public class Cliente_SIN_RESOLVER {
    private String dni;
    private String nombre;

    /**
     * Constructor de la clase Cliente_SIN_RESOLVER
     * @param dni DNI del cliente
     * @param nombre Nombre del cliente
     */
    public Cliente_SIN_RESOLVER(String dni, String nombre) {
        this.dni = dni;
        this.nombre = nombre;
    }

    /**
     * Obtiene el DNI del cliente
     * @return DNI del cliente
     */
    public String getDni() {
        return dni;
    }

    /**
     * Establece el DNI del cliente
     * @param dni DNI del cliente
     */
    public void setDni(String dni) {
        this.dni = dni;
    }

    /**
     * Obtiene el nombre del cliente
     * @return Nombre del cliente
     */
    public String getNombre() {
        return nombre;
    }

    /**
     * Establece el nombre del cliente
     * @param nombre Nombre del cliente
     */
    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    @Override
    public String toString() {
        return "Cliente_SIN_RESOLVER{" +
                "dni='" + dni + '\'' +
                ", nombre='" + nombre + '\'' +
                '}';
    }
}



