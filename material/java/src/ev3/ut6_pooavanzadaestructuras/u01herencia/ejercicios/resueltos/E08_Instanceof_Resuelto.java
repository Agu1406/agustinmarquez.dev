package ev3.ut6_pooavanzadaestructuras.u01herencia.ejercicios.resueltos;

/**
 * OBJETIVO: Clasifica objetos con instanceof.
 *
 * SOLUCIÓN: if/else con instanceof.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_Instanceof_Resuelto {
    public static void main(String[] args) {
        Object dato = "hola";
        if (dato instanceof String) {
            System.out.println("es String longitud=" + ((String) dato).length());
        }
    }
}
