package ev1.ut2_controlflujometodos.u04metodos.teoria;

/**
 * Teoria: metodos con valor de retorno ({@code return}) en Java.
 *
 * Objetivo: escribir metodos que calculan un resultado y lo devuelven al codigo que los llama.
 *
 * El tipo que va delante del nombre del metodo indica que devuelve:
 *
 *   - {@code int}: numeros enteros ({@code sumar}, {@code contarDigitos}).
 *   - {@code double}: numeros decimales ({@code calcularAreaCirculo}).
 *   - {@code String}: cadenas de texto ({@code obtenerMensaje}).
 *   - {@code boolean}: true o false ({@code esPar}, {@code esMayorDeEdad}).
 *   - {@code char}: un solo caracter ({@code primeraLetra}).
 *
 * Reglas importantes:
 *
 *   - Todo camino del metodo debe acabar en un {@code return} del tipo declarado (salvo {@code void}).
 *   - El valor devuelto se puede guardar: {@code resultado = sumar(7, 5);}
 *   - Tambien puedes usarlo directamente: {@code System.out.println(esPar(14));}
 *
 * Ejercicios en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}: del E21 al E30.
 * Bloque anterior: {@link U02_MetodosVoid}. Siguiente: {@link U04_MetodosParametros}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_MetodosReturn {

    public static int sumar(int primero, int segundo) {
        return primero + segundo;
    }

    public static double calcularAreaCirculo(double radio) {
        return Math.PI * radio * radio;
    }

    public static String obtenerMensaje(String asignatura) {
        return "Estudiando " + asignatura;
    }

    public static boolean esPar(int numero) {
        return numero % 2 == 0;
    }

    public static char primeraLetra(String texto) {
        return texto.charAt(0);
    }

    public static void main(String[] args) {
        int suma;
        double area;
        String mensaje;
        boolean par;
        char inicial;
        suma = sumar(7, 5);
        area = calcularAreaCirculo(3);
        mensaje = obtenerMensaje("Programacion");
        par = esPar(14);
        inicial = primeraLetra(mensaje);
        System.out.println("Suma: " + suma);
        System.out.println("Area: " + area);
        System.out.println(mensaje);
        System.out.println("Es par: " + par);
        System.out.println("Inicial: " + inicial);
    }
}
