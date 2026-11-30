package ev3.ut6_pooavanzadaestructuras.u01herencia.ejercicios.resueltos;

/**
 * OBJETIVO: Define una clase base Vehiculo con marca y toString.
 *
 * SOLUCIÓN: Clase Vehiculo y println.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_ClaseBase_Resuelto {
    public static void main(String[] args) {
        Vehiculo coche = new Vehiculo("Seat");
        System.out.println(coche);
    }

    static class Vehiculo {
        private final String marca;
        Vehiculo(String marca) { this.marca = marca; }
        @Override public String toString() { return "Vehiculo " + marca; }
    }
}
