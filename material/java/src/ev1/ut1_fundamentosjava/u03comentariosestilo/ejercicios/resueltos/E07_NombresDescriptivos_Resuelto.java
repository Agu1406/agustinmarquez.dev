package ev1.ut1_fundamentosjava.u03comentariosestilo.ejercicios.resueltos;

/**
 * OBJETIVO: Declara al inicio {@code nombreAlumno} con "Lucia", {@code edadAlumno} con 17 y
 * {@code notaFinal} con 8.5. Usa nombres descriptivos en camelCase (nada de
 * {@code a}, {@code x} ni {@code i}) y muestra "Lucia tiene 17 anios y nota 8.5".
 *
 * SOLUCIÓN: Cada nombre dice que guarda la variable y empieza en minuscula. Las tres
 * variables se declaran juntas al inicio de {@code main} y el {@code println}
 * las concatena en una sola frase.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_NombresDescriptivos_Resuelto {
    public static void main(String[] args) {
        String nombreAlumno = "Lucia";
        int edadAlumno = 17;
        double notaFinal = 8.5;

        System.out.println(nombreAlumno + " tiene " + edadAlumno + " anios y nota " + notaFinal);
    }
}
