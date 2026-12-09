package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U08_Jugador;

/**
 * Ejemplo de clase: jugador de un videojuego con atributos y constructor. Modela un
 * jugador con nombre, edad, estado online y saldo. Se usa desde
 * {@link U11_EjemploObjetosJuego} junto a {@link Partida} y {@link Inventario}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/09/2026
 * @see U11_EjemploObjetosJuego
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Jugador {

    /** Atributos comunes a todos los objetos de esta clase. */
    public String nombre;
    public int edad;
    public boolean online;
    public double saldo;

    public Jugador(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
        this.online = false;
        this.saldo = 0.0;
    }
}
