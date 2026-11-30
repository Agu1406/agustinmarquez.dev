package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Crea la clase {@code Partida} con {@code puntos} y un atributo estático
 * {@code mejorPuntuacion}. El constructor actualiza el récord solo si los puntos superan
 * al actual. Crea partidas de 50, 120 y 80 puntos y muestra el récord.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E39_RecordPuntuacion_Pendiente {

    static class Partida {
        static int mejorPuntuacion = 0;
        int puntos;

        Partida(int puntos) {
            // TODO: guardar los puntos y actualizar mejorPuntuacion si los supera.
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear partidas de 50, 120 y 80 puntos.
        // TODO 2: mostrar Partida.mejorPuntuacion.
    }
}
