package ev3.ut9_programacionfuncional.pf.u05repaso.ejercicios.resueltos;

// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

/**
 * OBJETIVO: Busca usuario "car" en lista (no existe -> "?"). Imprime usuario y longitud o 0 si no
 * hay valor util.
 *
 * SOLUCIÓN: Usuario no encontrado imprime ? y longitud 0. Conceptos: findFirst + orElse repaso;
 * Optional.ofNullable + map; Integracion UT9 completa.
 * Salida al ejecutar main:
 * ?
 * 0
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_RepasoFinalCombinado2_Resuelto {
    public static void main(String[] args) {
        // Lista de usuarios ana y bob; buscaremos "car" que no existe.
        List<String> users = List.of("ana", "bob");
        // stream filter findFirst orElse devuelve ? cuando no hay coincidencia exacta.
        String usuarioEncontrado = users.stream().filter(usuario -> usuario.equals("car")).findFirst().orElse("?");
        // Muestra ?: usuario buscado no esta en la lista de usuarios.
        System.out.println(usuarioEncontrado);
        // Optional map length sobre null devuelve 0 via orElse cuando no hay valor util.
        System.out.println(Optional.ofNullable(usuarioEncontrado.equals("?") ? null : usuarioEncontrado).map(String::length).orElse(0));
    }
}
