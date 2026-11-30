package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U11_EjemploObjetosJuego;

import ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U08_Jugador.Jugador;
import ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U09_Partida.Partida;
import ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U10_Inventario.Inventario;

/**
 * Varias clases del dominio juego trabajando juntas.
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Jugador jugador1 = new Jugador("Diego", 19);
        Jugador jugador2 = new Jugador("Lucia", 21);
        Partida partida = new Partida("Bosque Sombrio", 10, true);
        Inventario inventario = new Inventario("Pocion", 3, 1.2);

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
