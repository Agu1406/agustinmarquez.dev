package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U10_Inventario;

/**
 * Ejemplo de clase: objeto de inventario de un videojuego. Es el tercer tipo de objeto del
 * ejemplo de juego, junto a {@link Jugador} y {@link Partida}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/09/2026
 * @see U11_EjemploObjetosJuego
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Inventario {

    public String objeto;
    public int cantidad;
    public double pesoTotal;

    public Inventario(String objeto, int cantidad, double pesoTotal) {
        this.objeto = objeto;
        this.cantidad = cantidad;
        this.pesoTotal = pesoTotal;
    }
}
