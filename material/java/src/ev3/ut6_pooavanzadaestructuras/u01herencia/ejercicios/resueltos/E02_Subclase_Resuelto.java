package ev3.ut6_pooavanzadaestructuras.u01herencia.ejercicios.resueltos;

/**
 * OBJETIVO: Crea Coche que extends Vehiculo y anade puertas.
 *
 * SOLUCIÓN: Subclase con super y campo extra.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_Subclase_Resuelto {
    public static void main(String[] args) {
        Coche utilitario = new Coche("Renault", 5);
        System.out.println(utilitario);
    }

    static class Vehiculo {
        protected final String marca;
        Vehiculo(String marca) { this.marca = marca; }
    }

    static class Coche extends Vehiculo {
        private final int puertas;
        Coche(String marca, int puertas) {
            super(marca);
            this.puertas = puertas;
        }
        @Override public String toString() {
            return marca + " puertas=" + puertas;
        }
    }
}
