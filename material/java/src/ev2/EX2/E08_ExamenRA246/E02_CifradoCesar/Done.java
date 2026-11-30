package ev2.EX2.E08_ExamenRA246.E02_CifradoCesar;
import java.util.Scanner;
/**
 * César — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int desplazamiento = teclado.nextInt();
        teclado.nextLine();
        String mensaje = teclado.nextLine();
        StringBuilder cifrado = new StringBuilder();
        int cambiadas = 0;
        int posicion = 0;
        char letra;
        int base;
        int offset;
        int shift = ((desplazamiento % 26) + 26) % 26;

        while (posicion < mensaje.length()) {
            letra = mensaje.charAt(posicion);
            if (letra >= 'a' && letra <= 'z') {
                base = 'a';
                offset = (letra - base + shift) % 26;
                cifrado.append((char) (base + offset));
                cambiadas++;
            } else if (letra >= 'A' && letra <= 'Z') {
                base = 'A';
                offset = (letra - base + shift) % 26;
                cifrado.append((char) (base + offset));
                cambiadas++;
            } else {
                cifrado.append(letra);
            }
            posicion++;
        }
        System.out.println("Cifrado: " + cifrado);
        System.out.println("Letras cambiadas: " + cambiadas);
    }
}
