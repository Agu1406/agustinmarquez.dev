package ev1.ut2_controlflujometodos.u05repaso.teoria;

/**
 * Teoria: introduccion al repaso integrado de UT2 con una demo real de if dentro de for.
 *
 * Objetivo: consolidar bucles y condicionales combinados antes de examen o practica final de EV1.
 *
 * En UT2 has estudiado por separado condicionales (if, if-else, switch en u02condicionales),
 * bucles (for, while, do-while en u03bucles) y metodos (void, return, parametros en u04metodos).
 * Este subtema u05repaso mezcla las tres familias de bucles con las tres familias de
 * condicionales en problemas cortos, como los 30 ejercicios de {@code ejercicios/}.
 *
 * Matriz de combinaciones (9 patrones): for, while y do-while, cada uno con if, if-else
 * y switch. El detalle esta en {@link U08_MatrizCombinaciones}.
 *
 * Recorrido teorico recomendado: de {@link U02_ForConCondicionales} a
 * {@link U08_MatrizCombinaciones}. Practica: del E01 al E30 en {@code ejercicios/pendientes}
 * y {@code ejercicios/resueltos}. Cierre del subtema: {@link U10_Repaso}.
 *
 * Esta demo: un {@code for} recorre del 1 al 20 y un {@code if / else if / else}
 * clasifica cada numero. Ademas lleva un contador de multiplos de 3 y un acumulador
 * con la suma de los multiplos de 5.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_RepasoMixto {

    public static void main(String[] args) {
        int numero;
        int limite;
        int contadorMultiplosTres;
        int sumaMultiplosCinco;

        limite = 20;
        contadorMultiplosTres = 0;
        sumaMultiplosCinco = 0;

        System.out.println("Repaso UT2: for + if (numeros del 1 al " + limite + ")");
        for (numero = 1; numero <= limite; numero++) {
            if (numero % 15 == 0) {
                System.out.println(numero + " multiplo de 3 y de 5");
                contadorMultiplosTres++;
                sumaMultiplosCinco += numero;
            } else if (numero % 3 == 0) {
                System.out.println(numero + " multiplo de 3");
                contadorMultiplosTres++;
            } else if (numero % 5 == 0) {
                System.out.println(numero + " multiplo de 5");
                sumaMultiplosCinco += numero;
            } else {
                System.out.println(numero + " ninguno");
            }
        }

        System.out.println("\nMultiplos de 3 encontrados: " + contadorMultiplosTres);
        System.out.println("Suma de los multiplos de 5: " + sumaMultiplosCinco);
        System.out.println("Sigue el orden U02 a U10 en teoria/ y luego los 30 ejercicios.");
    }
}
