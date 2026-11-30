package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.resueltos;

/**
 * OBJETIVO: La media de 7 y 8 debería ser 7.5, pero el programa imprime 7.0. Encuentra el
 * bug lógico (división entera) y corrígelo. Después añade una aserción que compruebe que
 * la media está entre el valor mínimo y el máximo de las dos notas.
 *
 * SOLUCIÓN: {@code (notaUno + notaDos) / 2} es una división de enteros: da 7 y después se
 * convierte a 7.0. Dividiendo entre {@code 2.0} (o con un casteo a double) el resultado es
 * 7.5. La aserción comprueba que la media está entre 7 y 8.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_BugDivisionEntera_Resuelto {
    public static void main(String[] args) {
        int notaUno = 7;
        int notaDos = 8;
        double media;

        media = (notaUno + notaDos) / 2.0;
        assert media >= notaUno && media <= notaDos : "La media debe estar entre las dos notas";
        System.out.println("Media = " + media);
    }
}
