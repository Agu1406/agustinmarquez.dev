package ev2.EX2.E03_Examen.E03_BibliotecaLibros;

import java.util.ArrayList;
import java.util.Scanner;

/**
 * OBJETIVO: Catalogo con ArrayList y excepciones propias al prestar/devolver.
 *
 * SOLUCIÓN: buscar lanza LibroNoExisteException; prestar/devolver lanzan las propias.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    /** Busca un libro por ISBN; lanza excepcion si no esta. */
    public static Libro buscar(ArrayList<Libro> catalogo, String isbn) throws LibroNoExisteException {
        int indice = 0;
        while (indice < catalogo.size()) {
            if (catalogo.get(indice).getIsbn().equals(isbn)) {
                return catalogo.get(indice);
            }
            indice++;
        }
        throw new LibroNoExisteException(isbn);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ArrayList<Libro> catalogo;
        Libro encontrado;
        String operacion, isbn, titulo;
        int cantidad, indice, prestados;

        catalogo = new ArrayList<>();
        prestados = 0;

        cantidad = teclado.nextInt();
        indice = 0;
        while (indice < cantidad) {
            isbn = teclado.next();
            titulo = teclado.next();
            catalogo.add(new Libro(isbn, titulo));
            indice++;
        }

        operacion = teclado.next();
        while (!operacion.equals("FIN")) {
            isbn = teclado.next();
            try {
                encontrado = buscar(catalogo, isbn);
                if (operacion.equals("P")) {
                    encontrado.prestar();
                } else if (operacion.equals("D")) {
                    encontrado.devolver();
                }
            } catch (LibroNoExisteException | YaPrestadoException | NoPrestadoException error) {
                System.out.println(error.getMessage());
            }
            operacion = teclado.next();
        }

        indice = 0;
        while (indice < catalogo.size()) {
            System.out.println(catalogo.get(indice).toString());
            if (catalogo.get(indice).isPrestado()) {
                prestados++;
            }
            indice++;
        }
        System.out.println("Prestados: " + prestados);
    }
}
