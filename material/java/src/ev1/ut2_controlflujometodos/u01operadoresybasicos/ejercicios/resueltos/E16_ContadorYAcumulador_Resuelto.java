package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Parte de {@code contador = 0} y {@code suma = 0}. Para los valores 4, 7 y 10
 * (escritos uno tras otro, sin bucle) cuenta cada valor con {@code ++}
 * y súmalo con {@code +=}. Muestra el contador y la suma.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Un contador cuenta cuántas veces ocurre algo y un acumulador va sumando valores.
 * Con tres valores salen contador 3 y suma 21.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E16_ContadorYAcumulador_Resuelto {
    public static void main(String[] args) {
        int contador = 0;
        int suma = 0;

        contador++;
        suma += 4;
        contador++;
        suma += 7;
        contador++;
        suma += 10;
        System.out.println("contador = " + contador);
        System.out.println("suma = " + suma);
    }
}
