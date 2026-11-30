package ev1.ut2_controlflujometodos.u04metodos.teoria;

/**
 * Teoria: parametros de metodos en Java.
 *
 * Objetivo: pasar datos a un metodo para que trabaje con informacion distinta en cada llamada.
 *
 * Los parametros son variables locales que reciben valores al invocar el metodo. En la
 * declaracion se indica el tipo y el nombre; en la llamada se envian los valores (argumentos).
 * Ejemplo: {@code calcularMedia(7.0, 8.5, 6.0)} copia 7.0, 8.5 y 6.0 a los tres parametros.
 *
 * Paso por valor: en Java los tipos primitivos ({@code int}, {@code double}, {@code boolean}, etc.)
 * se copian al metodo. Si cambias el parametro dentro del metodo, la variable original en
 * {@code main} no se modifica.
 *
 * Orden de los parametros: deben coincidir en tipo y posicion al llamar al metodo.
 * {@code mostrarFicha("Ana", 20)} solo es valido si el metodo espera {@code (String, int)} en ese orden.
 *
 * Parametros y variables locales: declara al inicio del metodo las variables que necesites;
 * los parametros ya llegan definidos con los valores de la llamada.
 *
 * Ejercicios en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}: del E31 al E40.
 * Bloque anterior: {@link U03_MetodosReturn}. Siguiente: {@link U05_MetodosEstructuras}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_MetodosParametros {

    public static double calcularMedia(double notaUno, double notaDos, double notaTres) {
        double suma;
        double media;
        suma = notaUno + notaDos + notaTres;
        media = suma / 3.0;
        return media;
    }

    public static void mostrarFicha(String nombre, int edad) {
        System.out.println("Nombre: " + nombre + ", edad: " + edad);
    }

    public static void demostrarPasoPorValor(int numero) {
        numero = numero + 10;
        System.out.println("Dentro del metodo: " + numero);
    }

    public static void main(String[] args) {
        int valorOriginal;
        double media;
        valorOriginal = 5;
        media = calcularMedia(7.0, 8.5, 6.0);
        System.out.println("Media: " + media);
        mostrarFicha("Carlos", 19);
        System.out.println("Antes de llamar: " + valorOriginal);
        demostrarPasoPorValor(valorOriginal);
        System.out.println("Despues de llamar: " + valorOriginal);
    }
}
