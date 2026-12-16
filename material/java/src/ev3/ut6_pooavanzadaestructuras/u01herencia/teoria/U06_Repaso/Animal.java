package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U06_Repaso;

/**
 * Superclase del repaso: {@code protected}, {@code hacerSonido} y {@code toString}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see Perro
 * @see Gato
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Animal {

    protected String nombre;

    public Animal(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void hacerSonido() {
        System.out.println(nombre + " hace un sonido generico.");
    }

    @Override
    public String toString() {
        return "Animal{nombre='" + nombre + "'}";
    }
}
