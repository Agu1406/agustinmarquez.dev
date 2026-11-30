package ev2.ut5_pooexcepcionesio.u01poobasica.teoria;

/**
 * Un miembro {@code static} pertenece a la clase y no a cada objeto. Todas las
 * instancias comparten el mismo atributo estático, por ejemplo un contador de objetos
 * creados que además sirve para generar identificadores únicos.
 *
 * Un método estático se llama con el nombre de la clase, sin crear ningún objeto, y no
 * puede usar atributos de instancia. Con {@code static final} se declaran constantes.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, de E31 a E40.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_Estatico {

    static class Usuario {
        static final String PREFIJO = "ID";
        static int contador = 0;
        String id;

        Usuario() {
            contador++;
            this.id = PREFIJO + contador;
        }

        static int getContador() {
            return contador;
        }
    }

    public static void main(String[] args) {
        Usuario usuario1 = new Usuario();
        Usuario usuario2 = new Usuario();
        Usuario usuario3 = new Usuario();

        System.out.println("Usuarios creados: " + Usuario.getContador());
        System.out.println(usuario1.id + ", " + usuario2.id + ", " + usuario3.id);
    }
}
