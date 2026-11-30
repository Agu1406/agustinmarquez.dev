package ev3.ut9_programacionfuncional.pf.u01lambda.teoria;

import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

/**
 * Interfaz SAM de apoyo en el mismo paquete (divide).
 */
@FunctionalInterface
interface CalculadoraDivide {
    int dividir(int numero1, int numero2);
}

/**
 * Teoria: interfaces funcionales SAM (PDF diapos 10-11).
 *
 * Que es SAM: Single Abstract Method, una interfaz con exactamente un metodo abstracto.
 * La lambda es la implementacion de ese metodo sin escribir {@code new ... { }}.
 *
 * Demo en este archivo, en orden:
 * 1. Calculadoras propias (suma, resta, divide) como en la primera clase.
 * 2. Tipos estandar del JDK: Predicate, Function, Consumer y Supplier.
 *
 * Guion de clase: primero "contrato + lambda = comportamiento". Despues los tipos del
 * JDK que reutilizaras en filter, map, forEach y streams.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_InterfacesFuncionales {

    @FunctionalInterface
    interface CalculadoraSuma {
        int sumar(int numero1, int numero2);
    }

    @FunctionalInterface
    interface CalculadoraResta {
        int resta(int numero1, int numero2);
    }

    public static void main(String[] args) {
        demostrarCalculadorasPropias();
        demostrarTiposDelJdk();
    }

    /** Parte 1: SAM con interfaces que defines tu (metafora de la calculadora). */
    private static void demostrarCalculadorasPropias() {
        CalculadoraSuma calculadoraSuma;
        CalculadoraResta calculadoraResta;
        CalculadoraDivide calculadoraDivide;
        int resultadoSuma;
        int numero1;
        int numero2;
        int resultadoTradicional;

        // Se instancia la interfaz con una lambda: se definen las reglas de la operacion.
        // Desde aqui se puede llamar a sumar, resta y dividir como a un objeto util.
        calculadoraSuma = (primero, segundo) -> primero + segundo;
        calculadoraResta = (primero, segundo) -> primero - segundo;
        calculadoraDivide = (primero, segundo) -> primero / segundo;
        numero1 = 2;
        numero2 = 4;

        System.out.println("=== Interfaces propias (SAM) ===");

        resultadoSuma = calculadoraSuma.sumar(2, 6);
        System.out.println("Resultado suma (guardado en variable): " + resultadoSuma);
        System.out.println("Resultado resta: " + calculadoraResta.resta(10, 5));
        System.out.println("Resultado division: " + calculadoraDivide.dividir(100, 10));

        // Enfoque tradicional sin interfaz funcional: variables sueltas por operacion.
        // Funciona, pero si repites el patron muchas veces generas codigo similar (rompe DRY).
        resultadoTradicional = numero1 + numero2;
        System.out.println("Resultado tradicional de suma: " + resultadoTradicional);
        System.out.println();
    }

    /** Parte 2: Java ya trae interfaces funcionales para casos comunes (java.util.function). */
    private static void demostrarTiposDelJdk() {
        Predicate<String> esLarga;
        Function<String, Integer> longitud;
        Consumer<String> imprimir;
        Supplier<Double> aleatorio;

        // Predicate<T>: pregunta si cumple una condicion (test). Uso: filter, removeIf.
        // Function<T,R>: transforma T en R (apply). Uso: map.
        // Consumer<T>: recibe T y no devuelve nada (accept). Uso: forEach.
        // Supplier<T>: no recibe nada y produce T (get). Uso: fabricas y valores perezosos.
        esLarga = texto -> texto.length() > 5;
        longitud = String::length;
        imprimir = texto -> System.out.println(">> " + texto);
        aleatorio = Math::random;

        System.out.println("=== Tipos del JDK (java.util.function) ===");
        System.out.println("esLarga('lambda'): " + esLarga.test("lambda"));
        System.out.println("longitud('stream'): " + longitud.apply("stream"));
        imprimir.accept("Consumer de ejemplo");
        System.out.println("aleatorio: " + aleatorio.get());
    }
}
