package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase de utilidades {@code Matematicas} con los métodos estáticos
 * {@code cuadrado(int)} y {@code esPar(int)}. Llámalos desde {@code main} sin crear
 * ningún objeto.
 *
 * SOLUCIÓN: Un método estático se invoca con {@code Matematicas.cuadrado(...)} y no
 * necesita instancia porque no usa atributos de objeto. Con 7 sale 49 y no es par.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E34_MetodoEstaticoUtilidad_Resuelto {

    static class Matematicas {
        static int cuadrado(int numero) {
            return numero * numero;
        }

        static boolean esPar(int numero) {
            return numero % 2 == 0;
        }
    }

    public static void main(String[] args) {
        System.out.println("Cuadrado de 7: " + Matematicas.cuadrado(7));
        System.out.println("7 es par: " + Matematicas.esPar(7));
    }
}
