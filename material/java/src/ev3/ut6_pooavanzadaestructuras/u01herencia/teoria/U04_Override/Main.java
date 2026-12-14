package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U04_Override;

/**
 * Teoria: {@code @Override} y {@code super.metodo()}.
 *
 * OBJETIVO: sustituir el comportamiento heredado y, si hace falta, reutilizar
 * el de la superclase con {@code super.toString()}.
 *
 * Indice: {@code U01_Indice}. Anterior: {@code U03_SuperConstructores}.
 * Siguiente: {@code U05_Protected}. Practica: {@code E04_OverrideToString},
 * {@code E05_JerarquiaAnimal}.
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
        Gato michi;

        generico = new Animal("Criatura");
        rex = new Perro("Rex", "Pastor aleman");
        michi = new Gato("Michi");

        System.out.println("OVERRIDE\n");
        generico.hacerSonido();
        rex.hacerSonido();
        michi.hacerSonido();
        System.out.println();
        System.out.println(generico);
        System.out.println(rex);
        System.out.println("Raza: " + rex.getRaza());
        System.out.println(michi);
        System.out.println("\nSiguiente: U05_Protected");
    }
}
