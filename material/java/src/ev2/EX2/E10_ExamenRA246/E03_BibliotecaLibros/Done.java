package ev2.EX2.E10_ExamenRA246.E03_BibliotecaLibros;

import java.util.Scanner;

/**
 * Biblioteca — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    static Libro buscar(Libro[] catalogo, String isbn) {
        int indice = 0;
        while (indice < catalogo.length) {
            if (catalogo[indice].getIsbn().equals(isbn)) {
                return catalogo[indice];
            }
            indice++;
        }
        return null;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();
        Libro[] catalogo = new Libro[cantidad];
        int indice = 0;
        String operacion;
        String isbn;
        Libro encontrado;
        int prestados = 0;

        while (indice < cantidad) {
            catalogo[indice] = new Libro(teclado.next(), teclado.next());
            indice++;
        }

        operacion = teclado.next();
        while (!operacion.equals("FIN")) {
            isbn = teclado.next();
            encontrado = buscar(catalogo, isbn);
            if (encontrado == null) {
                System.out.println("No existe el libro " + isbn);
            } else if (operacion.equals("P")) {
                if (!encontrado.prestar()) {
                    System.out.println("Ya prestado: " + isbn);
                }
            } else if (operacion.equals("D")) {
                if (!encontrado.devolver()) {
                    System.out.println("No estaba prestado: " + isbn);
                }
            }
            operacion = teclado.next();
        }

        indice = 0;
        while (indice < cantidad) {
            System.out.println(catalogo[indice].toString());
            if (catalogo[indice].isPrestado()) {
                prestados++;
            }
            indice++;
        }
        System.out.println("Prestados: " + prestados);
    }
}
