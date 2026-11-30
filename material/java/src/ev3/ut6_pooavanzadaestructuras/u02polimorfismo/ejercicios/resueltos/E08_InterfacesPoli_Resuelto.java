package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.ejercicios.resueltos;

/**
 * OBJETIVO: Dibujable y polimorfismo.
 *
 * SOLUCIÓN: Interfaz polimorfica.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E08_InterfacesPoli_Resuelto {
    interface Dibujable { void dibujar(); }
    static class Punto implements Dibujable {
        public void dibujar() { System.out.println("."); }
    }
    static class Linea implements Dibujable {
        public void dibujar() { System.out.println("---"); }
    }
    public static void main(String[] args) {
        Dibujable[] d = { new Punto(), new Linea() };
        int indice;
        for (indice = 0; indice < d.length; indice++) {
            d[indice].dibujar();
        }
    }
}
