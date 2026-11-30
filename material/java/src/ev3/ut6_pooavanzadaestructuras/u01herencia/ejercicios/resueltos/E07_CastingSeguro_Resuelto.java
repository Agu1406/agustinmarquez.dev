package ev3.ut6_pooavanzadaestructuras.u01herencia.ejercicios.resueltos;

/**
 * OBJETIVO: Haz cast de Animal a Perro solo tras instanceof.
 *
 * SOLUCIÓN: if (animal instanceof Perro).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_CastingSeguro_Resuelto {
    public static void main(String[] args) {
        Animal animal = new Perro();
        if (animal instanceof Perro) {
            Perro perro = (Perro) animal;
            perro.ladrar();
        }
    }

    static class Animal {}
    static class Perro extends Animal {
        void ladrar() { System.out.println("guau"); }
    }
}
