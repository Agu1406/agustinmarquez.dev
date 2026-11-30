package ev1.ut2_controlflujometodos.u04metodos.teoria;

/**
 * Teoria: metodos que usan estructuras de control (if, bucles, switch).
 *
 * Objetivo: combinar metodos con condicionales y bucles para resolver problemas mas completos.
 *
 * Dentro de un metodo puedes usar las mismas estructuras que en {@code main}:
 *
 *   - if / else: devolver distintos resultados segun una condicion.
 *   - for / while / do-while: repetir calculos (sumar 1..n, tablas, contadores).
 *   - switch: elegir un resultado entre varias opciones fijas (dia de la semana, menu).
 *
 * La ventaja de meter la logica en un metodo es que {@code main} queda limpio: lee datos,
 * llama al metodo adecuado e imprime el resultado.
 *
 * Ejercicios en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}: del E41 al E50.
 * Bloque anterior: {@link U04_MetodosParametros}. Siguiente: {@link U06_MetodosSobrecarga}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_MetodosEstructuras {

    public static String calificarNota(double nota) {
        if (nota >= 5) {
            return "Aprobado";
        }
        return "Suspenso";
    }

    public static int sumarDelUnoAlN(int limite) {
        int suma;
        int numero;
        suma = 0;
        for (numero = 1; numero <= limite; numero++) {
            suma += numero;
        }
        return suma;
    }

    public static String nombreDia(int dia) {
        switch (dia) {
            case 1:
                return "Lunes";
            case 2:
                return "Martes";
            case 3:
                return "Miercoles";
            case 4:
                return "Jueves";
            case 5:
                return "Viernes";
            case 6:
                return "Sabado";
            case 7:
                return "Domingo";
            default:
                return "Invalido";
        }
    }

    public static String resumenNumero(int numero) {
        String paridad;
        int suma;
        suma = sumarDelUnoAlN(numero);
        paridad = (numero % 2 == 0) ? "par" : "impar";
        return "Numero " + numero + ", " + paridad + ", suma 1..n = " + suma;
    }

    public static void main(String[] args) {
        System.out.println(calificarNota(6.5));
        System.out.println(calificarNota(4.0));
        System.out.println("Suma 1..10: " + sumarDelUnoAlN(10));
        System.out.println(nombreDia(3));
        System.out.println(resumenNumero(8));
    }
}
