package ev2.ut5_pooexcepcionesio.u01poobasica.practicas.internojuego;

/**
 * Demo que une jugador, partida e inventario (practica interna).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Jugador jugador1;
        Jugador jugador2;
        Partida partida;
        Inventario inventario;

        jugador1 = new Jugador("Diego", 19);
        jugador2 = new Jugador("Lucia", 21);
        partida = new Partida("Bosque Sombrio", 10, true);
        inventario = new Inventario("Pocion", 3, 1.2);

        jugador1.online = true;
        jugador1.saldo = 25.75;
        jugador2.saldo = 8.40;

        System.out.println(jugador1.nombre + " saldo=" + jugador1.saldo);
        System.out.println(partida.nombreMapa + " max=" + partida.maxJugadores);
        System.out.println(inventario.objeto + " x" + inventario.cantidad);
    }
}