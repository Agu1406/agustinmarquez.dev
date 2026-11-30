package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Declara en la clase {@code Precio} la constante
 * {@code static final double IVA = 0.21} y un método estático {@code conIva(double base)}
 * que devuelve la base más el IVA. Muestra el IVA y el total de una base de 100.
 *
 * SOLUCIÓN: Una constante se declara {@code static final} y se escribe en mayúsculas. Se
 * usa con el nombre de la clase. Con base 100 el total es 121.0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E33_ConstanteStaticFinal_Resuelto {

    static class Precio {
        static final double IVA = 0.21;

        static double conIva(double base) {
            return base + base * IVA;
        }
    }

    public static void main(String[] args) {
        System.out.println("IVA: " + Precio.IVA);
        System.out.println("Total con IVA: " + Precio.conIva(100));
    }
}
