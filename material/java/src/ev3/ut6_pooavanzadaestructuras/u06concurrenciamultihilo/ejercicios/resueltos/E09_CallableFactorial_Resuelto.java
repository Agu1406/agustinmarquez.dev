package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

/**
 * OBJETIVO: Calcula en paralelo el factorial de 5, 8 y 10 usando Callable y ExecutorService.
 * Recoge cada resultado con Future.get y muestralo.
 *
 * SOLUCIÓN: Se crea un Callable por numero con un metodo factorial, se envian con submit a un
 * pool y se guardan los Future en una lista. get espera al resultado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_CallableFactorial_Resuelto {

    private static long factorial(int numero) {
        long resultado;
        int factor;

        resultado = 1;
        for (factor = 2; factor <= numero; factor++) {
            resultado *= factor;
        }
        return resultado;
    }

    public static void main(String[] args) throws Exception {
        ExecutorService piscina;
        List<Future<Long>> futuros;
        int[] numeros;
        int indice;
        Callable<Long> tarea;

        piscina = Executors.newFixedThreadPool(3);
        futuros = new ArrayList<>();
        numeros = new int[]{5, 8, 10};

        for (int numero : numeros) {
            tarea = () -> factorial(numero);
            futuros.add(piscina.submit(tarea));
        }

        for (indice = 0; indice < numeros.length; indice++) {
            System.out.println(numeros[indice] + "! = " + futuros.get(indice).get());
        }
        piscina.shutdown();
    }
}
