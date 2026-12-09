package ev3.ut9_programacionfuncional.pf.u04principios.teoria;

import java.util.Optional;
import java.util.concurrent.CompletableFuture;

/**
 * Teoria: monadas (PDF diapos 35).
 *
 * Que es una monada (idea practica): un patron para encadenar computaciones cuando cada
 * paso puede fallar o producir un contexto especial (valor opcional, asincronia, error)
 * sin anidar if-null ni callbacks infinitos.
 *
 * Operaciones tipicas: envolver un valor, {@code map} para transformarlo dentro del
 * contexto y {@code flatMap} para encadenar otro paso que tambien devuelve el contexto.
 *
 * Ejemplos en Java:
 * - {@link Optional}: valor que puede faltar.
 * - {@link CompletableFuture}: valor que llegara mas tarde (asincrono).
 *
 * Por que no memorizar la definicion formal: en DAM basta entender el patron, que es
 * encadenar sin perder el manejo de ausencia o error. Optional.map y Future.thenApply son
 * la misma idea con distinto contexto.
 *
 * Ejemplo: Optional.map y CompletableFuture.supplyAsync mas thenApply.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U07_Monadas {

    public static void main(String[] args) {
        Optional<String> nombre;
        Optional<String> saludo;
        CompletableFuture<String> futuro;

        nombre = Optional.of("Ana");
        saludo = nombre.map(texto -> "Hola, " + texto);
        futuro = CompletableFuture
                .supplyAsync(() -> "datos")
                .thenApply(dato -> dato.toUpperCase());

        System.out.println("Optional map: " + saludo.orElse("?"));
        System.out.println("CompletableFuture: " + futuro.join());
    }
}
