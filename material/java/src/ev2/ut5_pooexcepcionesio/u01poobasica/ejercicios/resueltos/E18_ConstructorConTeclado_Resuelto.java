package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Lee por teclado nombre y edad de dos personas, crea con ellas dos objetos
 * {@code Persona} usando su constructor y muestra quién es mayor.
 *
 * SOLUCIÓN: Se leen los datos con {@code nextLine} y {@code nextInt} (limpiando el salto
 * de línea con {@code nextLine}) y se pasan al constructor. Después se comparan las
 * edades.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E18_ConstructorConTeclado_Resuelto {

    static class Persona {
        String nombre;
        int edad;

        Persona(String nombre, int edad) {
            this.nombre = nombre;
            this.edad = edad;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre1;
        int edad1;
        String nombre2;
        int edad2;
        Persona persona1;
        Persona persona2;

        System.out.print("Nombre de la primera persona: ");
        nombre1 = teclado.nextLine();
        System.out.print("Edad: ");
        edad1 = teclado.nextInt();
        teclado.nextLine();
        System.out.print("Nombre de la segunda persona: ");
        nombre2 = teclado.nextLine();
        System.out.print("Edad: ");
        edad2 = teclado.nextInt();

        persona1 = new Persona(nombre1, edad1);
        persona2 = new Persona(nombre2, edad2);

        if (persona1.edad > persona2.edad) {
            System.out.println("Mayor: " + persona1.nombre);
        } else if (persona2.edad > persona1.edad) {
            System.out.println("Mayor: " + persona2.nombre);
        } else {
            System.out.println("Tienen la misma edad");
        }
    }
}
