package ev3.ut9_programacionfuncional.pf.u01lambda.teoria;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

/**
 * Teoria: repaso de u01lambda.
 *
 * Objetivo: consolidar lambda, interfaces funcionales y referencias a metodos antes de
 * pasar a los ejercicios del subtema y a los streams de u02streams.
 *
 * Que repasar, en orden:
 * 1. U02_Lambda: sintaxis {@code (parametros) -> cuerpo} y por que sustituye la clase anonima.
 * 2. U03_InterfacesFuncionales: Predicate, Function, Consumer y Supplier.
 * 3. U04_ReferenciasMetodo: cuando {@code Clase::metodo} sustituye a la lambda.
 *
 * Esta demo junta los cuatro tipos del JDK sobre una misma lista de ciudades y ordena
 * con lambda y con referencia.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_Repaso {

    public static void main(String[] args) {
        List<String> ciudades;
        Predicate<String> empiezaPorM;
        Function<String, Integer> longitud;
        Consumer<String> imprimir;
        Supplier<List<String>> fabricaListas;
        List<String> nuevaLista;

        ciudades = new ArrayList<>(List.of("Madrid", "Cadiz", "Malaga", "Almeria", "Lugo"));
        empiezaPorM = ciudad -> ciudad.startsWith("M");
        longitud = String::length;
        imprimir = ciudad -> System.out.println(">> " + ciudad);
        fabricaListas = ArrayList::new;
        nuevaLista = fabricaListas.get();

        System.out.println("Repaso u01lambda");

        System.out.println("Predicate (empieza por M):");
        for (String ciudad : ciudades) {
            if (empiezaPorM.test(ciudad)) {
                nuevaLista.add(ciudad);
            }
        }
        System.out.println(nuevaLista);

        System.out.println("Function (longitud de Cadiz): " + longitud.apply("Cadiz"));

        System.out.println("Consumer con forEach:");
        ciudades.forEach(imprimir);

        // Ordenar con lambda y despues con referencia a metodo.
        Collections.sort(ciudades, (primera, segunda) -> primera.length() - segunda.length());
        System.out.println("Orden con lambda por longitud: " + ciudades);
        ciudades.sort(String::compareTo);
        System.out.println("Orden con referencia alfabetico: " + ciudades);

        System.out.println("\nCuando lo domines, pasa a ejercicios/ y despues a u02streams.");
    }
}
