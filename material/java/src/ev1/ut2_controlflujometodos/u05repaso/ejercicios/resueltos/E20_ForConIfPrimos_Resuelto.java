package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un for recorre del 2 al 50 y muestra los numeros primos. Usa un segundo for para buscar divisores, un if y break.
 *
 * SOLUCIÓN: El for externo recorre los candidatos; el interno busca un divisor hasta la raiz. Si un if encuentra divisor, marca esPrimo en false y sale con break. Al terminar, otro if imprime los primos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E20_ForConIfPrimos_Resuelto {

    public static void main(String[] args) {
        int candidato;
        int divisor;
        boolean esPrimo;

        for (candidato = 2; candidato <= 50; candidato++) {
            esPrimo = true;
            for (divisor = 2; divisor * divisor <= candidato; divisor++) {
                if (candidato % divisor == 0) {
                    esPrimo = false;
                    break;
                }
            }
            if (esPrimo) {
                System.out.println(candidato);
            }
        }
    }
}
