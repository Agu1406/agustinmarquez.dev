package ev1.ut1_fundamentosjava.u03comentariosestilo.ejercicios.resueltos;

/**
 * OBJETIVO: Calcula el area de un rectangulo de base 6 y altura 4. Declara las tres
 * variables {@code baseRectangulo}, {@code alturaRectangulo} y {@code areaRectangulo}
 * todas juntas al inicio de {@code main}, justo debajo de la firma, y asigna los
 * valores despues. Muestra "Area: 24".
 *
 * SOLUCIÓN: Primero se declaran las tres variables sin mezclar con instrucciones.
 * Despues se asignan la base y la altura, se calcula el area y se muestra. Asi se
 * ve de un vistazo con que datos trabaja el metodo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_VariablesAlInicio_Resuelto {
    public static void main(String[] args) {
        int baseRectangulo;
        int alturaRectangulo;
        int areaRectangulo;

        baseRectangulo = 6;
        alturaRectangulo = 4;
        areaRectangulo = baseRectangulo * alturaRectangulo;

        System.out.println("Area: " + areaRectangulo);
    }
}
