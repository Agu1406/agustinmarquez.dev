package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Interfaz con default descripcion() y override opcional.
 *
 * SOLUCIÓN: default aporta comportamiento en interfaz.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E04_DefaultMethod_Resuelto {
    interface Saludo {
        default void hola() { System.out.println("Hola desde default"); }
    }
    static class Alumno implements Saludo { }
    static class Profesor implements Saludo {
        public void hola() { System.out.println("Hola, soy profesor"); }
    }
    public static void main(String[] args) {
        Saludo[] personas = { new Alumno(), new Profesor() };
        int indice;
        for (indice = 0; indice < personas.length; indice++) {
            personas[indice].hola();
        }
    }
}
