package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

/**
 * OBJETIVO: Crea el metodo String resumenNumero, que diga si n es par o impar y la suma del 1 a n.
 * En main imprime resumenNumero(8).
 *
 * SOLUCIÓN: La paridad sale con el operador ternario y la suma con un for. Con 8 el texto incluye
 * par y la suma.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E44_Combinada_Resuelto {
    public static String resumenNumero(int n) {
        String paridad;
        int suma;
        int numero;
        paridad = (n % 2 == 0) ? "par" : "impar";
        suma = 0;
        for (numero = 1; numero <= n; numero++) {
            suma += numero;
        }
        return "Numero " + n + ", " + paridad + ", suma 1..n = " + suma;
    }

    public static void main(String[] args) {
        System.out.println(resumenNumero(8));
    }
}
