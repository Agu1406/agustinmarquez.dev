package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Clase Forma con color; Circulo extends y muestra color heredado.
 *
 * SOLUCIÓN: extends reutiliza atributo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E01_HerenciaRapida_Resuelto {
    static class Forma {
        String color;
        Forma(String color) { this.color = color; }
    }
    static class Circulo extends Forma {
        double radio;
        Circulo(String color, double radio) {
            super(color);
            this.radio = radio;
        }
    }
    public static void main(String[] args) {
        Circulo c = new Circulo("rojo", 2);
        System.out.println(c.color + " r=" + c.radio);
    }
}
