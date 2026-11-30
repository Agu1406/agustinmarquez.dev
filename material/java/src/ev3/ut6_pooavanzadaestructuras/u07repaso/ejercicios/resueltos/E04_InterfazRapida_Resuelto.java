package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Mostrable con mostrar().
 *
 * SOLUCIÓN: implements
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E04_InterfazRapida_Resuelto {
    interface Mostrable { void mostrar(); }
    static class Mensaje implements Mostrable {
        String texto;
        Mensaje(String texto) { this.texto = texto; }
        public void mostrar() { System.out.println(texto); }
    }
    public static void main(String[] args) {
        Mostrable m = new Mensaje("Hola");
        m.mostrar();
    }
}
