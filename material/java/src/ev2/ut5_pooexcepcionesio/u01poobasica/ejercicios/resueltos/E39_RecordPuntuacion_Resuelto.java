package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Partida} con {@code puntos} y un atributo estático
 * {@code mejorPuntuacion}. El constructor actualiza el récord solo si los puntos superan
 * al actual. Crea partidas de 50, 120 y 80 puntos y muestra el récord.
 *
 * SOLUCIÓN: El estático guarda el máximo visto hasta el momento. Cada constructor lo
 * compara con sus puntos. Tras las tres partidas el récord es 120.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E39_RecordPuntuacion_Resuelto {

    static class Partida {
        static int mejorPuntuacion = 0;
        int puntos;

        Partida(int puntos) {
            this.puntos = puntos;
            if (puntos > mejorPuntuacion) {
                mejorPuntuacion = puntos;
            }
        }
    }

    public static void main(String[] args) {
        new Partida(50);
        new Partida(120);
        new Partida(80);

        System.out.println("Mejor puntuacion: " + Partida.mejorPuntuacion);
    }
}
