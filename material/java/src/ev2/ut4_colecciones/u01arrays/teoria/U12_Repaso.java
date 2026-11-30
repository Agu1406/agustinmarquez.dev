package ev2.ut4_colecciones.u01arrays.teoria;

/**
 * OBJETIVO: Repaso de arrays — recorrido, suma, máximo y copia.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U12_Repaso {

    public static void main(String[] args) {
        int[] notas = { 4, 7, 9, 6 };
        int suma = 0;
        int maximo = notas[0];
        for (int indice = 0; indice < notas.length; indice++) {
            suma += notas[indice];
            if (notas[indice] > maximo) {
                maximo = notas[indice];
            }
        }
        int[] copia = new int[notas.length];
        for (int indice = 0; indice < notas.length; indice++) {
            copia[indice] = notas[indice];
        }
        System.out.println("suma=" + suma + " maximo=" + maximo + " copia[0]=" + copia[0]);
    }
}
