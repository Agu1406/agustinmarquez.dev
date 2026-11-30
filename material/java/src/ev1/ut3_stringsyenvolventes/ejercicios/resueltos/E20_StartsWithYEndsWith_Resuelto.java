package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Con el nombre de archivo informe_2026.pdf comprueba startsWith de informe, endsWith
 * de .pdf y endsWith de .docx. Muestra tambien si una cadena vacia esta vacia con isEmpty().
 *
 * SOLUCIÓN: startsWith y endsWith devuelven un boolean segun el principio o el final del texto.
 * isEmpty es true solo cuando length() es 0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E20_StartsWithYEndsWith_Resuelto {
    public static void main(String[] args) {
        String archivo = "informe_2026.pdf";
        String vacio = "";

        System.out.println("Empieza por informe: " + archivo.startsWith("informe"));
        System.out.println("Termina en .pdf: " + archivo.endsWith(".pdf"));
        System.out.println("Termina en .docx: " + archivo.endsWith(".docx"));
        System.out.println("Cadena vacia isEmpty: " + vacio.isEmpty());
        System.out.println("Archivo isEmpty: " + archivo.isEmpty());
    }
}
