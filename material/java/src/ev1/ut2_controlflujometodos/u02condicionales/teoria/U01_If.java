package ev1.ut2_controlflujometodos.u02condicionales.teoria;

/**
 * Teoria: estructura {@code if} en Java.
 *
 * Objetivo: ejecutar un bloque solo cuando se cumple una condicion booleana.
 * Cinco ejemplos seguidos sin menu: numeros, booleanos, char y {@code String}.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E01 al E10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_If {

    public static void main(String[] args) {
        int nota;
        double altura;
        boolean hoyLunes;
        char letra;
        String nombre;

        System.out.println("\nDemo 1: nota >= 5");
        nota = 7;
        if (nota >= 5) {
            System.out.println("Aprobado con " + nota);
        }

        System.out.println("\nDemo 2: altura minima en atraccion (>= 1.40 m)");
        altura = 1.38;
        if (altura >= 1.40) {
            System.out.println("Puedes subir a la atraccion");
        } else {
            System.out.println("Altura " + altura + " m: no alcanza el minimo");
        }

        System.out.println("\nDemo 3: boolean hoyLunes");
        hoyLunes = true;
        if (hoyLunes) {
            System.out.println("Hoy toca clase de Java");
        }

        System.out.println("\nDemo 4: comparar char");
        letra = 'A';
        if (letra == 'A') {
            System.out.println("Letra A: excelente");
        }

        System.out.println("\nDemo 5: comparar String con equals");
        nombre = "Agustin";
        if (nombre.equals("Agustin")) {
            System.out.println("Hola, " + nombre);
        }
    }
}