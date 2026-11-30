package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Quita los espacios de '   Programacion en Java   ' con trim, sustituye a por A y
 * Java por Python.
 *
 * SOLUCIÓN: trim quita los espacios de los extremos. replace sustituye todas las apariciones.
 * Cada llamada devuelve un String nuevo que se guarda en una variable.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E15_ReemplazarYTrim_Resuelto {
    public static void main(String[] args) {
        String texto = "   Programacion en Java   ";
        String limpio;
        String conMayusculaA;
        String conPython;

        limpio = texto.trim();
        conMayusculaA = limpio.replace('a', 'A');
        conPython = limpio.replace("Java", "Python");
        System.out.println("Limpio: [" + limpio + "]");
        System.out.println("Con A: " + conMayusculaA);
        System.out.println("Con Python: " + conPython);
    }
}
