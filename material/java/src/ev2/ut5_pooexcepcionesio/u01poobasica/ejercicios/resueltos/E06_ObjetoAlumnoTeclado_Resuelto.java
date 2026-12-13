package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Lee por teclado el nombre y la nota de un alumno, guárdalos en un objeto
 * {@code Alumno} y muestra si ha aprobado (nota mayor o igual que 5).
 *
 * SOLUCIÓN: Se lee el nombre con {@code nextLine} y la nota con {@code nextDouble}, y se
 * guardan en los atributos del objeto. Después se comprueba la nota leyendo el atributo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_ObjetoAlumnoTeclado_Resuelto {

    static class Alumno {
        String nombre;
        double nota;
    }

    public static void main(String[] args) {
        Scanner teclado;
        Alumno alumno;
        teclado = new Scanner(System.in);
        alumno = new Alumno();

        System.out.print("Nombre del alumno: ");
        alumno.nombre = teclado.nextLine();
        System.out.print("Nota: ");
        alumno.nota = teclado.nextDouble();

        if (alumno.nota >= 5) {
            System.out.println(alumno.nombre + " ha aprobado con " + alumno.nota);
        } else {
            System.out.println(alumno.nombre + " ha suspendido con " + alumno.nota);
        }
    }
}
