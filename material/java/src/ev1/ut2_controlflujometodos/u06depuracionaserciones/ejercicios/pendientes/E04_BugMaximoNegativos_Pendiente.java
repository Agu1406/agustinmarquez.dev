package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.pendientes;

/**
 * OBJETIVO: Este programa debería imprimir el máximo del array (-2), pero imprime otro
 * valor. Ejecútalo, encuentra el bug lógico y corrígelo. Después añade una aserción que
 * compruebe que el máximo es -2.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_BugMaximoNegativos_Pendiente {
    public static void main(String[] args) {
        int[] valores = {-5, -2, -9};
        int maximo = 0;
        int indice;

        for (indice = 0; indice < valores.length; indice++) {
            if (valores[indice] > maximo) {
                maximo = valores[indice];
            }
        }
        // TODO: assert del resultado esperado
        System.out.println("Maximo = " + maximo);
    }
}
