package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Persona equals por nombre.
 *
 * SOLUCIÓN: equals
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E07_OverrideEqualsIdea_Resuelto {
    static class Persona {
        String nombre;
        Persona(String nombre) { this.nombre = nombre; }
        public boolean equals(Object otro) {
            if (!(otro instanceof Persona persona)) {
                return false;
            }
            return nombre.equals(persona.nombre);
        }
    }
    public static void main(String[] args) {
        Persona a = new Persona("Ana");
        Persona b = new Persona("Ana");
        System.out.println(a.equals(b));
    }
}
