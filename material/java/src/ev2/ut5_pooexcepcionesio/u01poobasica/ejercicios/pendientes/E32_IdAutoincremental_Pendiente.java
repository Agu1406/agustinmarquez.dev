package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Crea la clase {@code Cliente} con un atributo
 * {@code static int siguienteId = 1} y un {@code id} de instancia. El constructor asigna
 * el siguiente identificador y lo incrementa. Crea tres clientes y muestra sus ids.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E32_IdAutoincremental_Pendiente {

    static class Cliente {
        static int siguienteId = 1;
        int id;

        Cliente() {
            // TODO: asignar id = siguienteId y sumar 1 a siguienteId.
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear tres clientes.
        // TODO 2: mostrar el id de cada uno.
    }
}
