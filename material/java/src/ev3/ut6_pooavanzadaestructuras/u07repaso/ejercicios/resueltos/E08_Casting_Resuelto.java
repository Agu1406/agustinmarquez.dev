package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Object[] instanceof.
 *
 * SOLUCIÓN: Cast seguro
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E08_Casting_Resuelto {
    public static void main(String[] args) {
        Object[] datos = { "hola", 5 };
        int indice;
        Object valor;
        for (indice = 0; indice < datos.length; indice++) {
            valor = datos[indice];
            if (valor instanceof String cadena) {
                System.out.println("String " + cadena.length());
            } else if (valor instanceof Integer numero) {
                System.out.println("Integer " + numero);
            }
        }
    }
}
