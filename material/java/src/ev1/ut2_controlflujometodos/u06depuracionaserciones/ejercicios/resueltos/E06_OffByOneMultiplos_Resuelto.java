package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.resueltos;

/**
 * OBJETIVO: Este programa debería contar los múltiplos de 3 entre 1 y 30, ambos incluidos
 * (son 10), pero cuenta uno menos. Encuentra el off-by-one y corrígelo. Después añade una
 * aserción que compruebe que el total es 10.
 *
 * SOLUCIÓN: La condición {@code numero < limite} dejaba fuera el 30, que también es
 * múltiplo de 3. Con {@code numero <= limite} se cuentan los 10 múltiplos y la aserción
 * final lo confirma.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_OffByOneMultiplos_Resuelto {
    public static void main(String[] args) {
        int limite = 30;
        int contadorMultiplos = 0;
        int numero;

        for (numero = 1; numero <= limite; numero++) {
            if (numero % 3 == 0) {
                contadorMultiplos++;
            }
        }
        assert contadorMultiplos == 10 : "Deberian ser 10 multiplos y hay " + contadorMultiplos;
        System.out.println("Multiplos de 3 hasta " + limite + ": " + contadorMultiplos);
    }
}
