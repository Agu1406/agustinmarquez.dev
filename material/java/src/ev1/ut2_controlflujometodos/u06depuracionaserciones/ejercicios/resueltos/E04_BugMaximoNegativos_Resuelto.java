package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.resueltos;

/**
 * OBJETIVO: Este programa debería imprimir el máximo del array (-2), pero imprime otro
 * valor. Ejecútalo, encuentra el bug lógico y corrígelo. Después añade una aserción que
 * compruebe que el máximo es -2.
 *
 * SOLUCIÓN: El bug era inicializar maximo a 0: como todos los valores son negativos,
 * ninguno lo supera y el resultado era 0. Se corrige partiendo del primer elemento del
 * array, {@code maximo = valores[0]}. La aserción final confirma el resultado esperado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_BugMaximoNegativos_Resuelto {
    public static void main(String[] args) {
        int[] valores = {-5, -2, -9};
        int maximo = valores[0];
        int indice;

        for (indice = 1; indice < valores.length; indice++) {
            if (valores[indice] > maximo) {
                maximo = valores[indice];
            }
        }
        assert maximo == -2 : "El maximo deberia ser -2 y es " + maximo;
        System.out.println("Maximo = " + maximo);
    }
}
