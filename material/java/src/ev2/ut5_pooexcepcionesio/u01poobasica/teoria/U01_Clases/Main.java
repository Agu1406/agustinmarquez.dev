package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U01_Clases;

/**
 * Una clase es la plantilla que describe que datos (atributos) tiene algo. Un objeto
 * es una copia concreta de esa plantilla, creada con el operador {@code new}.
 *
 * Practica en ejercicios/pendientes y ejercicios/resueltos, de E01 a E10.
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {
    public static void main(String[] args) {
        Coche coche = new Coche();
        coche.marca = "Toyota";
        coche.velocidad = 90;
        System.out.println(coche.marca + " a " + coche.velocidad + " km/h");
    }
}
