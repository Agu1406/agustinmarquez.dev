package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.pendientes;

import java.util.Optional;

/**
 * OBJETIVO: Implementa buscarEmail(usuario): devuelve email si usuario es "ana", si no empty. En
 * main imprime orElse("sin email") para "ana" y para un usuario inexistente.
 * Salida esperada al ejecutar main:
 * ana@test.com
 * sin email
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_BuscarEmail_Pendiente {
    // TODO: devolver Optional.of(email) si existe, Optional.empty() si no
    static Optional<String> buscarEmail(String usuario) {
        return Optional.empty();
    }

    public static void main(String[] args) {
        // TODO: implementar buscarEmail y mostrar orElse para usuario existente e inexistente
    }
}
