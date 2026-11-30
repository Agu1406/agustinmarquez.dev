package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea una clase {@code Luz} con un atributo booleano {@code encendida} y los
 * métodos {@code encender}, {@code apagar} y {@code alternar}. Úsalos en {@code main} y
 * muestra el estado después de cada llamada.
 *
 * SOLUCIÓN: Cada método cambia el estado interno del objeto. {@code alternar} invierte el
 * valor actual con {@code !encendida}. La secuencia da true, false, true.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_MetodosDeEstado_Resuelto {

    static class Luz {
        boolean encendida;

        void encender() {
            encendida = true;
        }

        void apagar() {
            encendida = false;
        }

        void alternar() {
            encendida = !encendida;
        }
    }

    public static void main(String[] args) {
        Luz luz = new Luz();

        luz.encender();
        System.out.println("Tras encender: " + luz.encendida);
        luz.apagar();
        System.out.println("Tras apagar: " + luz.encendida);
        luz.alternar();
        System.out.println("Tras alternar: " + luz.encendida);
    }
}
