package ev3.ut6_pooavanzadaestructuras.u01herencia.ejercicios.resueltos;

/**
 * OBJETIVO: Obliga a llamar super(...) en la subclase.
 *
 * SOLUCIÓN: Empleado -> Programador con super(nombre).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_SuperConstructor_Resuelto {
    public static void main(String[] args) {
        Programador ana = new Programador("Ana", "Java");
        System.out.println(ana.resumen());
    }

    static class Empleado {
        protected final String nombre;
        Empleado(String nombre) { this.nombre = nombre; }
    }

    static class Programador extends Empleado {
        private final String lenguaje;
        Programador(String nombre, String lenguaje) {
            super(nombre);
            this.lenguaje = lenguaje;
        }
        String resumen() { return nombre + " codea " + lenguaje; }
    }
}
