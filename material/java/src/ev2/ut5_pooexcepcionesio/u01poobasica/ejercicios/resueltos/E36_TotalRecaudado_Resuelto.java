package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Entrada} con {@code precio} y un atributo estático
 * {@code recaudado} al que cada constructor suma su precio. Crea tres entradas de 10,
 * 12.5 y 8 euros y muestra lo recaudado.
 *
 * SOLUCIÓN: El estático actúa como acumulador compartido. Cada {@code new Entrada} le
 * suma su precio, y el total final es 30.5.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E36_TotalRecaudado_Resuelto {

    static class Entrada {
        static double recaudado = 0;
        double precio;

        Entrada(double precio) {
            this.precio = precio;
            recaudado += precio;
        }
    }

    public static void main(String[] args) {
        new Entrada(10);
        new Entrada(12.5);
        new Entrada(8);

        System.out.println("Total recaudado: " + Entrada.recaudado + " euros");
    }
}
