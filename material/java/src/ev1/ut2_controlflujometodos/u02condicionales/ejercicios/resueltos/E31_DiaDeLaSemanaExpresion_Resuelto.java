package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el entero 3, usa un switch expresion con flechas para guardar el dia de la semana del 1 al 7 en un String y mostrarlo. Otro valor: Valor invalido.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> El switch devuelve el nombre del dia en cada rama con {@code ->}; no hay {@code break}. El resultado se asigna a {@code nombre}.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E31_DiaDeLaSemanaExpresion_Resuelto {
    public static void main(String[] args) {
        int dia;
        String nombre;

        dia = 3;
        nombre = switch (dia) {
            case 1 -> "Lunes";
            case 2 -> "Martes";
            case 3 -> "Miercoles";
            case 4 -> "Jueves";
            case 5 -> "Viernes";
            case 6 -> "Sabado";
            case 7 -> "Domingo";
            default -> "Valor invalido";
        };
        System.out.println(nombre);
    }
}
