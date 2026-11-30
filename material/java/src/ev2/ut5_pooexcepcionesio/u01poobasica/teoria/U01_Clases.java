package ev2.ut5_pooexcepcionesio.u01poobasica.teoria;

/**
 * Una clase es la plantilla que describe qué datos (atributos) tiene algo. Un objeto
 * es una copia concreta de esa plantilla, creada con el operador {@code new}. Con la
 * clase {@code Coche} definimos marca y velocidad una sola vez y después podemos
 * crear tantos coches como queramos.
 *
 * Los atributos de un objeto se leen y se escriben con el operador punto.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, de E01 a E10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Clases {

    static class Coche {
        String marca;
        int velocidad;
    }

    public static void main(String[] args) {
        Coche coche = new Coche();

        coche.marca = "Toyota";
        coche.velocidad = 90;

        System.out.println(coche.marca + " a " + coche.velocidad + " km/h");
    }
}
