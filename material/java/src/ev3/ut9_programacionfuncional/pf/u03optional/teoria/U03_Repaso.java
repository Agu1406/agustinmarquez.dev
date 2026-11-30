package ev3.ut9_programacionfuncional.pf.u03optional.teoria;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.function.Function;
import java.util.function.Predicate;

/**
 * Teoria: repaso de u03optional.
 *
 * Objetivo: consolidar Optional y composicion funcional antes de pasar a los ejercicios
 * del subtema y a los principios de u04principios.
 *
 * Que repasar, en orden:
 * 1. U01_Optional: of, empty, ofNullable, orElse, map y por que evita el null.
 * 2. U02_ComposicionFuncional: andThen, compose, Comparator.comparing y Predicate.and.
 *
 * Esta demo busca un telefono dentro de un mapa simulado con Optional, transforma el
 * resultado con map y compone funciones, comparadores y predicados sobre una lista de nombres.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_Repaso {

    public static void main(String[] args) {
        Optional<String> telefonoAna;
        Optional<String> telefonoZoe;
        Function<String, String> quitarEspacios;
        Function<String, String> aMayusculas;
        Function<String, String> normalizar;
        List<String> nombres;
        Comparator<String> porLongitudYAlfabeto;
        Predicate<String> empiezaPorA;
        Predicate<String> corto;
        Predicate<String> empiezaPorAYCorto;
        List<String> filtrados;

        telefonoAna = buscarTelefono("ana");
        telefonoZoe = buscarTelefono("zoe");
        quitarEspacios = texto -> texto.replace(" ", "");
        aMayusculas = String::toUpperCase;
        normalizar = quitarEspacios.andThen(aMayusculas);
        nombres = new ArrayList<>(List.of("Eva", "Ana", "Alberto", "Luis", "Al"));
        porLongitudYAlfabeto = Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder());
        empiezaPorA = nombre -> nombre.startsWith("A");
        corto = nombre -> nombre.length() <= 3;
        empiezaPorAYCorto = empiezaPorA.and(corto);
        filtrados = new ArrayList<>();

        System.out.println("Optional con valor: " + telefonoAna.map(String::length).orElse(0));
        System.out.println("Optional vacio: " + telefonoZoe.orElse("sin telefono"));
        System.out.println("andThen: " + normalizar.apply(" hola mundo "));

        nombres.sort(porLongitudYAlfabeto);
        System.out.println("Orden por longitud y alfabeto: " + nombres);

        for (String nombre : nombres) {
            if (empiezaPorAYCorto.test(nombre)) {
                filtrados.add(nombre);
            }
        }
        System.out.println("Predicate and (empieza por A y corto): " + filtrados);

        System.out.println("\nCuando lo domines, pasa a ejercicios/ y despues a u04principios.");
    }

    private static Optional<String> buscarTelefono(String usuario) {
        if ("ana".equals(usuario)) {
            return Optional.of("600123456");
        }
        return Optional.empty();
    }
}
