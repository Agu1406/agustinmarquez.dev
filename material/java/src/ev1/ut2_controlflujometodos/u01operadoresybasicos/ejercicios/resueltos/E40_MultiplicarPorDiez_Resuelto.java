package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Calcula 7 por 10 usando solo desplazamientos y una suma:
 * {@code (x << 3) + (x << 1)}.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code x << 3} es {@code x * 8} y {@code x << 1} es {@code x * 2}; juntos hacen {@code x * 10}.
 * Con 7 sale 70.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E40_MultiplicarPorDiez_Resuelto {
    public static void main(String[] args) {
        int x = 7;
        int resultado;

        resultado = (x << 3) + (x << 1);
        System.out.println(resultado);
    }
}
