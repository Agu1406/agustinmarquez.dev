package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U05_Final;

/**
 * Teoria: {@code final} en metodos y en clases.
 *
 * OBJETIVO: un metodo {@code final} no se sobrescribe; una clase {@code final}
 * no admite subclases (aqui {@link Sello}).
 *
 * Anterior: {@code U04_Protected}.
 * Siguiente: {@code U06_Repaso}. Practica: {@code E09_FinalClase}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Perro rex;
        Sello sello;

        rex = new Perro("Rex");
        sello = new Sello("OFICIAL");

        System.out.println("FINAL (metodo y clase)\n");
        rex.identificar();
        rex.hacerSonido();
        System.out.println("Sello (clase final): " + sello.getTexto());
        System.out.println("\nSiguiente: U06_Repaso");
    }
}
