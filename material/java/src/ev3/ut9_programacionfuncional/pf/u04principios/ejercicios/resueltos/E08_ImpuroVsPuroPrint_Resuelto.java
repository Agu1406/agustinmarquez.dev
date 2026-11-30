package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.resueltos;



/**
 * OBJETIVO: Define impuroImprime (imprime x y lo devuelve) y puroDoble (return x*2). Llamalos con 3
 * e imprime resultado de puroDoble.
 *
 * SOLUCIÓN: impuroImprime escribe 3; puroDoble devuelve 6 que main imprime. Conceptos: Efecto
 * secundario en impuroImprime; puroDoble referencialmente transparente; Separar logica de I/O.
 * Salida al ejecutar main:
 * 3
 * 6
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ImpuroVsPuroPrint_Resuelto {
    // impuroImprime tiene efecto secundario (println) ademas de devolver el mismo valor.
    static int impuroImprime(int x) { System.out.println(x); return x; }
    // puroDoble solo retorna x*2 sin I/O ni estado global: funcion pura.
    static int puroDoble(int x) { return x * 2; }


    public static void main(String[] args) {
        // Invocacion impura: escribe 3 en consola como efecto colateral visible.
        impuroImprime(3);
        // puroDoble(3) devuelve 6; println muestra resultado sin efectos extra en el calculo.
        System.out.println(puroDoble(3));
    }
}
