package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.teoria;

import java.util.ArrayList;
import java.util.List;

/**
 * Teoria: lista dinamica con ArrayList.
 *
 * Una lista guarda elementos en orden y permite repetidos. ArrayList crece sola, a diferencia
 * del array fijo. Ejemplo: add, add por posicion, get, set, remove, contains, indexOf y size. Con
 * {@code List<Integer>} se usan las envolventes: remove(int) quita por posicion y
 * remove(Integer.valueOf(x)) quita por valor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_ArrayList {

    public static void main(String[] args) {
        List<String> modulos;
        List<Integer> notas;
        int indice;
        int suma;
        boolean existe;

        modulos = new ArrayList<>();
        modulos.add("Programacion");
        modulos.add("Bases de datos");
        modulos.add("Entornos");
        modulos.add(1, "Lenguajes de marcas");

        System.out.println("Modulos (" + modulos.size() + "):");
        for (indice = 0; indice < modulos.size(); indice++) {
            System.out.println("  " + indice + " -> " + modulos.get(indice));
        }

        modulos.set(0, "Programacion Java");
        modulos.remove("Entornos");
        existe = modulos.contains("Bases de datos");
        System.out.println("\nContiene Bases de datos: " + existe);
        System.out.println("Posicion de Bases de datos: " + modulos.indexOf("Bases de datos"));
        System.out.println("Lista final: " + modulos);

        notas = new ArrayList<>();
        notas.add(7);
        notas.add(9);
        notas.add(5);
        notas.remove(0);
        notas.remove(Integer.valueOf(9));
        suma = 0;
        for (int nota : notas) {
            suma += nota;
        }
        System.out.println("\nNotas tras quitar por posicion y por valor: " + notas + " (suma " + suma + ")");
    }
}
