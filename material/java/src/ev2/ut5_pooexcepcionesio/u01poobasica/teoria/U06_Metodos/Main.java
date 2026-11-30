package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U06_Metodos;

/**
 * Los métodos de instancia definen el comportamiento del objeto. Se llaman con el
 * operador punto sobre un objeto concreto y pueden usar sus atributos. Aquí
 * {@code calcularArea} devuelve un valor y {@code toString} (con {@code @Override})
 * devuelve el texto que se muestra al imprimir el objeto.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, de E01 a E10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {
    public static void main(String[] args) {
        Rectangulo figura1 = new Rectangulo(10, 10);
        Rectangulo figura2 = new Rectangulo(15, 20);

        System.out.println("Area figura 1 --> " + figura1.calcularArea());
        System.out.println("Area figura 2 --> " + figura2.calcularArea());
        System.out.println(figura1);
        System.out.println(figura2);
    }
}
