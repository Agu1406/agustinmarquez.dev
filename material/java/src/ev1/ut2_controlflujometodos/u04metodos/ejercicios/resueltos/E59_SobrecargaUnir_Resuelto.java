package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

/**
 * OBJETIVO: Crea tres versiones del metodo String unir: dos Strings, tres Strings y un String con
 * un int. Todas devuelven el texto unido por un espacio. Pruebalas en main.
 *
 * SOLUCIÓN: Cambian el numero y el tipo de los parametros, y todas devuelven String. Las versiones
 * se distinguen por la firma.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E59_SobrecargaUnir_Resuelto {
    public static String unir(String primero, String segundo) {
        return primero + " " + segundo;
    }

    public static String unir(String primero, String segundo, String tercero) {
        return primero + " " + segundo + " " + tercero;
    }

    public static String unir(String texto, int numero) {
        return texto + " " + numero;
    }

    public static void main(String[] args) {
        System.out.println(unir("Hola", "mundo"));
        System.out.println(unir("Uno", "dos", "tres"));
        System.out.println(unir("Curso", 2026));
    }
}
