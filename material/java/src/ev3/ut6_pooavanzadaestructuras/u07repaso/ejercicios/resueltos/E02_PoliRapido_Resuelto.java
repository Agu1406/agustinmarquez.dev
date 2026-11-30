package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Metodo pintar(Forma f) imprime color.
 *
 * SOLUCIÓN: parametro tipo base.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E02_PoliRapido_Resuelto {
    static class Forma { String color; Forma(String c){color=c;} }
    static void pintar(Forma f) { System.out.println("Color " + f.color); }
    static class Triangulo extends Forma { Triangulo(String c){super(c);} }
    public static void main(String[] args) {
        pintar(new Triangulo("azul"));
    }
}
