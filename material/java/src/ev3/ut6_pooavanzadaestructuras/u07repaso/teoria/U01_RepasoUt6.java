package ev3.ut6_pooavanzadaestructuras.u07repaso.teoria;

/**
 * OBJETIVO: Mini repaso: herencia + polimorfismo en una lista.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_RepasoUt6 {
    static class Forma { String nombre; Forma(String n){nombre=n;} }
    static class Circulo extends Forma { Circulo(String n){super(n);} }
    public static void main(String[] args) {
        Forma[] f = { new Circulo("c1"), new Forma("f1") };
        int indice;
        for (indice = 0; indice < f.length; indice++) {
            System.out.println(f[indice].nombre);
        }
    }
}
