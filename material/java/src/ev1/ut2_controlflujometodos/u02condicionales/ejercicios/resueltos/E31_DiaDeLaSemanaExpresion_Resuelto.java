package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * OBJETIVO: Con el entero 3, usa un switch expresion con flechas para guardar el dia de la semana del 1 al 7 en un String y mostrarlo. Otro valor: Valor invalido.
 *
 *
 * SOLUCIÓN: El switch devuelve el nombre del dia en cada rama con {@code ->}; no hay {@code break}. El resultado se asigna a {@code nombre}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E31_DiaDeLaSemanaExpresion_Resuelto {
    public static void main(String[] args) {
        int dia;
        String nombre;

        dia = 3;
        nombre = switch (dia) {
            case 1 -> "Lunes", 2 -> "Martes", 3 -> "Miercoles", 4 -> "Jueves", 5 -> "Viernes", 6 -> "Sabado", 7 -> "Domingo";
            default -> "Valor invalido";
        };
        System.out.println(nombre);
    }
}
