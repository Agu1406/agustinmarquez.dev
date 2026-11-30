package ev3.ut7_persistenciajdbcapi.u02basesdatos.teoria;

/**
 * Teoria: proyectos con base de datos en varias capas (UT7). API REST, JDBC y MVC. Demo del
 * recorrido de una peticion.
 *
 * Objetivo: ver como encajan las piezas de una aplicacion real que guarda datos.
 *
 * Una peticion recorre las capas de arriba abajo: el cliente (navegador o app) llama a un
 * controlador, el controlador delega en un servicio, el servicio usa un DAO y el DAO habla con la
 * base de datos con JDBC. La respuesta vuelve por el mismo camino.
 *
 * MVC separa Modelo (datos y reglas), Vista (lo que se muestra) y Controlador (recibe la accion
 * del usuario). En una API REST la vista es el JSON que se devuelve.
 *
 * Cada capa solo conoce a la de debajo. Asi se puede probar el servicio con un DAO falso y cambiar
 * MySQL por otra base sin tocar los controladores.
 *
 * Los proyectos de practica de este curso aplican este esquema: biblioteca, aplicacion bancaria y
 * comercio electronico. El demo imprime el viaje de una peticion de alta de alumno.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_ProyectosConBd {

    public static void main(String[] args) {
        String[] capas;
        String[] acciones;
        int paso;

        capas = new String[] {"Cliente", "Controlador", "Servicio", "DAO", "Base de datos"};
        acciones = new String[] {
                "POST /alumnos con {nombre: Ana}",
                "valida el cuerpo y llama al servicio",
                "aplica reglas (nombre no vacio) y llama al DAO",
                "prepara INSERT INTO alumnos (nombre) VALUES (?)",
                "guarda la fila y devuelve el id generado"
        };

        System.out.println("Ida de la peticion");
        for (paso = 0; paso < capas.length; paso++) {
            System.out.println("  " + (paso + 1) + ". " + capas[paso] + ": " + acciones[paso]);
        }

        System.out.println("\nVuelta: id generado -> DAO -> servicio -> controlador -> JSON 201 Created al cliente");
    }
}
