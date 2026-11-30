package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Scanner;

/**
 * OBJETIVO: ArrayList stock y muestra menu 1 listar 2 contar 0 salir con Scanner (fijo opcion 1
 * en demo).
 *
 * SOLUCIÓN: Simular menu leyendo una linea del teclado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E48_ConcesionarioMenuSimple_Resuelto {

    static class Coche {
            private final String marca;
            private final double precio;

            Coche(String marca, double precio) {
                this.marca = marca;
                this.precio = precio;
            }

            String getMarca() {
                return marca;
            }

            double getPrecio() {
                return precio;
            }

            @Override
            public String toString() {
                return marca + " - " + precio + " EUR";
            }
        }

    public static void main(String[] args) {
            Scanner teclado = new Scanner(System.in);
                    ArrayList<Coche> stock = new ArrayList<>();
                    String linea;
                    stock.add(new Coche("Seat", 10000));
                    System.out.println("1 listar 0 salir");
                    System.out.print("Opcion: ");
                    linea = teclado.nextLine();
                    if ("1".equals(linea.trim())) {
                        for (Coche coche : stock) {
                            System.out.println(coche);
                        }
                    }
        }
}
