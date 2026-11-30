package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.resueltos;

/**
 * OBJETIVO: Este programa debería sumar los elementos del array (resultado 30), pero se
 * detiene con una excepción. Ejecútalo, lee el mensaje de error, localiza el off-by-one
 * en el bucle y corrígelo.
 *
 * SOLUCIÓN: El array tiene 4 posiciones (índices 0 a 3). La condición {@code <=} intentaba
 * leer el índice 4 y lanzaba ArrayIndexOutOfBoundsException. Con {@code <} el bucle se
 * detiene a tiempo y la suma es 30.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_OffByOneSuma_Resuelto {
    public static void main(String[] args) {
        int[] numeros = {3, 6, 9, 12};
        int suma = 0;
        int indice;

        for (indice = 0; indice < numeros.length; indice++) {
            suma += numeros[indice];
        }
        System.out.println("Suma = " + suma);
    }
}
