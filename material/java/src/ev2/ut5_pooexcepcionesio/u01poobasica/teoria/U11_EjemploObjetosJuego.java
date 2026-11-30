package ev2.ut5_pooexcepcionesio.u01poobasica.teoria;

/**
 * Demo de clase: varias clases del dominio juego trabajando juntas. Crea instancias
 * independientes de {@link U08_Jugador}, {@link U09_Partida} y {@link U10_Inventario}
 * y muestra sus atributos por consola.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/09/2026
 * @see U08_Jugador
 * @see U09_Partida
 * @see U10_Inventario
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U11_EjemploObjetosJuego {

    public static void main(String[] args) {
        U08_Jugador jugador1 = new U08_Jugador("Diego", 19);
        U08_Jugador jugador2 = new U08_Jugador("Lucia", 21);
        U09_Partida partida = new U09_Partida("Bosque Sombrio", 10, true);
        U10_Inventario inventario = new U10_Inventario("Pocion", 3, 1.2);

        jugador1.online = true;
        jugador1.saldo = 25.75;

        jugador2.online = false;
        jugador2.saldo = 8.40;

        System.out.println("Jugador 1: " + jugador1.nombre + ", edad " + jugador1.edad
                + ", online=" + jugador1.online + ", saldo=" + jugador1.saldo);
        System.out.println("Jugador 2: " + jugador2.nombre + ", edad " + jugador2.edad
                + ", online=" + jugador2.online + ", saldo=" + jugador2.saldo);
        System.out.println("Partida: " + partida.nombreMapa + ", max " + partida.maxJugadores
                + ", clasificada=" + partida.clasificada);
        System.out.println("Inventario: " + inventario.objeto + " x" + inventario.cantidad
                + ", peso=" + inventario.pesoTotal);
    }
}
