package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Usa un atributo {@code static} para contar cuántos objetos {@code Usuario} se
 * crean. Crea tres usuarios y muestra el total desde la clase.
 *
 * SOLUCIÓN: El atributo estático existe una sola vez y lo comparten todos los objetos.
 * Cada constructor suma 1, así que tras tres {@code new} el total es 3.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E31_EstaticoContador_Resuelto {

    static class Usuario {
        static int totalUsuarios = 0;

        Usuario() {
            totalUsuarios++;
        }
    }

    public static void main(String[] args) {
        new Usuario();
        new Usuario();
        new Usuario();

        System.out.println("Total usuarios creados: " + Usuario.totalUsuarios);
    }
}
