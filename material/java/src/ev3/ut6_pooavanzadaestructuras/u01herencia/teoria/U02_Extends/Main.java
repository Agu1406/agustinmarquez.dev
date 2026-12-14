package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U02_Extends;

/**
 * Teoria: {@code extends} y la relacion "es un".
 *
 * OBJETIVO: ver que la subclase recibe campos y metodos de la superclase sin
 * copiar codigo. Aqui Perro hereda {@code presentar()} sin {@code @Override}.
 *
 * Indice: {@code U01_Indice}. Siguiente: {@code U03_SuperConstructores}.
 * Practica: {@code E01_ClaseBase}, {@code E02_Subclase}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Animal generico;
        Perro rex;

        generico = new Animal("Criatura");
        rex = new Perro("Rex");

        System.out.println("EXTENDS (sin override)\n");
        generico.presentar();
        rex.presentar();
        System.out.println("Nombre del perro (heredado): " + rex.getNombre());
        System.out.println("\nSiguiente: U03_SuperConstructores");
    }
}
