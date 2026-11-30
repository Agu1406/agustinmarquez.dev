package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Usa un atributo {@code static} para contar cuántos objetos {@code Usuario} se
 * crean. Crea tres usuarios y muestra el total desde la clase.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E31_EstaticoContador_Pendiente {

    static class Usuario {
        static int totalUsuarios = 0;

        Usuario() {
            // TODO: incrementar totalUsuarios.
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear 3 objetos Usuario.
        // TODO 2: mostrar Usuario.totalUsuarios.
    }
}
