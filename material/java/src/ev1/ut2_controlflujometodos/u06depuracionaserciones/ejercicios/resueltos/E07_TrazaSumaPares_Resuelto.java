package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.resueltos;

/**
 * OBJETIVO: Este programa suma los números pares del 1 al 10 (resultado 30). Añade dentro
 * del bucle una traza con System.out.println que muestre, en cada vuelta, el valor de
 * numero y de acumulado, con el prefijo [TRAZA]. Fíjate en qué vueltas cambia acumulado.
 *
 * SOLUCIÓN: El println va al final del cuerpo del bucle, fuera del if, para que salga en
 * todas las vueltas. Así se ve que acumulado solo cambia con 2, 4, 6, 8 y 10. Una vez
 * entendido, las trazas se borran. La aserción final comprueba el 30.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_TrazaSumaPares_Resuelto {
    public static void main(String[] args) {
        int limite = 10;
        int acumulado = 0;
        int numero;

        for (numero = 1; numero <= limite; numero++) {
            if (numero % 2 == 0) {
                acumulado += numero;
            }
            System.out.println("[TRAZA] numero=" + numero + " acumulado=" + acumulado);
        }
        assert acumulado == 30 : "La suma de pares deberia ser 30";
        System.out.println("Suma de pares = " + acumulado);
    }
}
