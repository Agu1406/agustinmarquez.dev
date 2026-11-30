package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con a = 12, b = 4 y el operador *, usa un switch expresion para guardar en un String el resultado de sumar, restar, multiplicar o dividir, y mostrarlo. Otro operador: Operador invalido.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> El switch expresion devuelve un texto por operador. La division usa {@code (double) a / b} para no perder los decimales.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E33_CalculadoraExpresion_Resuelto {
    public static void main(String[] args) {
        int a;
        int b;
        char op;
        String resultado;

        a = 12;
        b = 4;
        op = '*';
        resultado = switch (op) {
            case '+' -> "Suma: " + (a + b);
            case '-' -> "Resta: " + (a - b);
            case '*' -> "Producto: " + (a * b);
            case '/' -> "Division: " + ((double) a / b);
            default -> "Operador invalido";
        };
        System.out.println(resultado);
    }
}
