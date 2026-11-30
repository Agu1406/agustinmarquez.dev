package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

/**
 * OBJETIVO: Crea tres versiones del metodo void imprimir: una con String, otra con int y otra con
 * double. Cada una debe mostrar un prefijo distinto (Texto, Entero, Decimal). Llamalas desde main.
 *
 * SOLUCIÓN: El tipo del argumento decide la version: imprimir("hola"), imprimir(5) e imprimir(2.5)
 * ejecutan metodos diferentes.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E53_SobrecargaImprimir_Resuelto {
    public static void imprimir(String texto) {
        System.out.println("Texto: " + texto);
    }

    public static void imprimir(int numero) {
        System.out.println("Entero: " + numero);
    }

    public static void imprimir(double numero) {
        System.out.println("Decimal: " + numero);
    }

    public static void main(String[] args) {
        imprimir("hola");
        imprimir(5);
        imprimir(2.5);
    }
}
