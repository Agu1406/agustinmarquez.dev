package ev1.ut2_controlflujometodos.u02condicionales.teoria;

/**
 * Teoria: {@code if-else} en Java.
 *
 * Objetivo: elegir entre dos caminos segun una condicion.
 * Cinco ejemplos if/else sin menu.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E11 al E20.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_IfElse {

    public static void main(String[] args) {
        int edad;
        double altura;
        boolean hoyLunes;
        char letra;
        String nombre;

        System.out.println("\nDemo 1: edad >= 18");
        edad = 17;
        if (edad >= 18) {
            System.out.println("Mayor de edad");
        } else {
            System.out.println("Menor de edad");
        }

        System.out.println("\nDemo 2: altura atraccion");
        altura = 1.45;
        if (altura >= 1.40) {
            System.out.println("Acceso permitido");
        } else {
            System.out.println("Acceso denegado");
        }

        System.out.println("\nDemo 3: hoyLunes");
        hoyLunes = false;
        if (hoyLunes) {
            System.out.println("Es lunes");
        } else {
            System.out.println("No es lunes");
        }

        System.out.println("\nDemo 4: letra A u otra");
        letra = 'B';
        if (letra == 'A') {
            System.out.println("Nota A");
        } else {
            System.out.println("Otra letra: " + letra);
        }

        System.out.println("\nDemo 5: nombre Agustin u otro");
        nombre = "Dani";
        if (nombre.equals("Agustin")) {
            System.out.println("Profesor local");
        } else {
            System.out.println("Hola, " + nombre);
        }
    }
}
