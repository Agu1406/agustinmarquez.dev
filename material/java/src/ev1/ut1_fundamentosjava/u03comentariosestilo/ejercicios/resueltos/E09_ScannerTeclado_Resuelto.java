package ev1.ut1_fundamentosjava.u03comentariosestilo.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Pide el nombre por teclado con un {@code Scanner} llamado {@code teclado} y
 * muestra "Hola, " seguido del nombre. Declara {@code teclado} y {@code nombreAlumno}
 * al inicio de {@code main}, no cierres el {@code Scanner} y explica con un
 * comentario de linea por que el nombre de la variable es {@code teclado}.
 *
 * SOLUCIÓN: Las dos variables se declaran al inicio. El {@code Scanner} se llama
 * siempre {@code teclado} porque lee del teclado, y no se llama a {@code close()}.
 * {@code nextLine} lee la linea completa que escribe el alumno.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_ScannerTeclado_Resuelto {
    public static void main(String[] args) {
        // Se llama teclado porque su origen de datos es el teclado (System.in)
        Scanner teclado = new Scanner(System.in);
        String nombreAlumno;

        System.out.println("Escribe tu nombre:");
        nombreAlumno = teclado.nextLine();

        System.out.println("Hola, " + nombreAlumno);
    }
}
