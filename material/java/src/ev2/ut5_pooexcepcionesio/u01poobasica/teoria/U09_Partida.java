package ev2.ut5_pooexcepcionesio.u01poobasica.teoria;

/**
 * Demo de clase: partida o mapa de un videojuego. Es otra clase del mismo dominio que
 * {@link U08_Jugador}, para mostrar varios tipos de objetos relacionados.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/09/2026
 * @see U11_EjemploObjetosJuego
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U09_Partida {

    public String nombreMapa;
    public int maxJugadores;
    public boolean clasificada;

    public U09_Partida(String nombreMapa, int maxJugadores, boolean clasificada) {
        this.nombreMapa = nombreMapa;
        this.maxJugadores = maxJugadores;
        this.clasificada = clasificada;
    }
}
