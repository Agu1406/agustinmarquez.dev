package ev3.ut9_programacionfuncional.pf.u04principios.teoria;

import java.util.List;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.stream.Collectors;

/**
 * Teoria: repaso de u04principios.
 *
 * Objetivo: consolidar los principios del paradigma funcional antes de los ejercicios del
 * subtema y del repaso final de UT9.
 *
 * Que repasar, en orden:
 * 1. U01_ParadigmaFuncional: que es y por que aparece en Java.
 * 2. U02_FuncionesPurasyInmutabilidad: pureza, collect frente a forEach mas add.
 * 3. U03_TransparenciaReferencial: sustituir una expresion por su valor.
 * 4. U04_FuncionesOrdenSuperior: funciones que reciben o devuelven funciones.
 * 5. U05_Currificacion: f(a, b) convertida en f(a)(b).
 * 6. U06_RecursionFuncional: caso base y caso recursivo.
 * 7. U07_Monadas: encadenar con map sobre Optional y CompletableFuture.
 *
 * Esta demo junta una funcion pura, una HOF, una funcion currificada y recursion en un
 * mismo main.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U08_Repaso {

    private static int cuadrado(int numero) {
        return numero * numero;
    }

    private static List<Integer> filtrarPor(List<Integer> numeros, Predicate<Integer> condicion) {
        return numeros.stream().filter(condicion).collect(Collectors.toList());
    }

    private static int sumaRecursiva(List<Integer> numeros, int indice) {
        if (indice >= numeros.size()) {
            return 0;
        }
        return numeros.get(indice) + sumaRecursiva(numeros, indice + 1);
    }

    public static void main(String[] args) {
        List<Integer> numeros;
        List<Integer> cuadrados;
        List<Integer> pares;
        Function<Integer, Function<Integer, Integer>> multiplicarPor;
        Function<Integer, Integer> triple;

        numeros = List.of(1, 2, 3, 4, 5, 6);
        cuadrados = numeros.stream().map(U08_Repaso::cuadrado).collect(Collectors.toList());
        pares = filtrarPor(numeros, numero -> numero % 2 == 0);
        multiplicarPor = factor -> valor -> valor * factor;
        triple = multiplicarPor.apply(3);

        System.out.println("Funcion pura (cuadrados): " + cuadrados + " y la fuente sigue igual: " + numeros);
        System.out.println("HOF (filtrarPor pares): " + pares);
        System.out.println("Currying (triple de 7): " + triple.apply(7));
        System.out.println("Recursion (suma 1..6): " + sumaRecursiva(numeros, 0));

        System.out.println("\nCuando lo domines, pasa a ejercicios/ y despues al repaso final de u05repaso.");
    }
}
