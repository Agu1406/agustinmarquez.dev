package ev3.ut9_programacionfuncional.pf.u04principios.teoria;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Teoria: funciones puras e inmutabilidad (PDF diapos 28-29).
 *
 * Que es una funcion pura: depende solo de sus parametros, no lee ni modifica estado
 * global y no produce efectos secundarios (imprimir, escribir un fichero, mutar listas
 * externas). Misma entrada, misma salida siempre.
 *
 * Que es la inmutabilidad: datos que no cambian despues de crearse. {@code List.of}
 * devuelve una lista inmutable y transformar con stream y collect crea otra lista en
 * lugar de alterar la original.
 *
 * Por que importa: el codigo es mas facil de razonar, de testear y de paralelizar. Si no
 * hay estado compartido que cambie, dos hilos no se pisan.
 *
 * Anti-patron mostrado: forEach que hace add en una lista externa. Funciona en secuencial
 * pero es fragil e incorrecto en parallelStream.
 *
 * Patron preferido: map mas collect devuelve una lista nueva y la fuente queda intacta.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_FuncionesPurasyInmutabilidad {

    private static int contadorGlobal = 0;

    public static int cuadrado(int numero) {
        return numero * numero;
    }

    public static int fImpura() {
        return 2 * contadorGlobal;
    }

    public static void gImpura() {
        contadorGlobal++;
    }

    public static void main(String[] args) {
        List<String> nombres;
        List<String> mal;
        List<String> bien;
        List<String> inmutable;

        nombres = List.of("ana", "bob");
        mal = new ArrayList<>();
        inmutable = List.of("John");

        System.out.println("Pura cuadrado(5): " + cuadrado(5));

        nombres.stream()
                .map(String::toUpperCase)
                .forEach(mal::add);
        System.out.println("Impuro (forEach + add externo): " + mal);

        bien = nombres.stream()
                .map(String::toUpperCase)
                .collect(Collectors.toList());
        System.out.println("Preferible collect: " + bien);

        System.out.println("List.of es inmutable: " + inmutable);
    }
}
